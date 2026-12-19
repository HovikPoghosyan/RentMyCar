import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { useSelector } from 'react-redux';
import { askCarAssistant } from 'services/firebaseAi';
import GeminiAssistant from './GeminiAssistant';

jest.mock('react-redux', () => ({ useSelector: jest.fn() }), { virtual: true });
jest.mock('react-router-dom', () => ({
   Link: ({ to, children, ...props }) => <a href={to} {...props}>{children}</a>,
}), { virtual: true });
jest.mock('services/firebaseAi', () => ({
   askCarAssistant: jest.fn(),
   isFirebaseConfigured: true,
}));

let container;
let root;
let cars;
const originalActEnvironment = global.IS_REACT_ACT_ENVIRONMENT;
const originalVisualViewport = Object.getOwnPropertyDescriptor(window, 'visualViewport');

beforeEach(() => {
   global.IS_REACT_ACT_ENVIRONMENT = true;
   cars = [{ id: 7, isFavorite: true, model: { name: 'Family car' } }];
   useSelector.mockImplementation(selector => selector({ list: { allCars: cars } }));
   askCarAssistant.mockResolvedValue('Try the family car.');
   container = document.createElement('div');
   document.body.appendChild(container);
   root = createRoot(container);
   act(() => root.render(<GeminiAssistant />));
});

afterEach(() => {
   act(() => root.unmount());
   container.remove();
   global.IS_REACT_ACT_ENVIRONMENT = originalActEnvironment;
   if (originalVisualViewport) Object.defineProperty(window, 'visualViewport', originalVisualViewport);
   else delete window.visualViewport;
   jest.restoreAllMocks();
   jest.clearAllMocks();
});

const launcher = () => container.querySelector('[aria-expanded]');
const open = () => act(() => launcher().click());
const suggestion = text => [...container.querySelectorAll('button')].find(button => button.textContent === text);

test('opens with a labeled panel and focuses the question input', () => {
   expect(container.querySelector('section')).toBeNull();
   open();

   expect(launcher().getAttribute('aria-expanded')).toBe('true');
   expect(document.getElementById(launcher().getAttribute('aria-controls'))).toBe(container.querySelector('section'));
   expect(document.activeElement).toBe(container.querySelector('input'));
   expect(container.querySelector('[aria-label="Send question"]').disabled).toBe(true);
   expect(container.querySelector('[role="log"]')).not.toBeNull();
});

test('Escape closes the panel and returns focus to the launcher', () => {
   open();
   act(() => container.querySelector('input').dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })));

   expect(container.querySelector('section')).toBeNull();
   expect(document.activeElement).toBe(launcher());
});

test('close button returns focus to the launcher', () => {
   open();
   act(() => container.querySelector('[aria-label="Close AI assistant"]').click());

   expect(container.querySelector('section')).toBeNull();
   expect(document.activeElement).toBe(launcher());
});

test('disables questions and suggestions while waiting, then renders the answer', async () => {
   let resolveAnswer;
   askCarAssistant.mockImplementation(() => new Promise(resolve => { resolveAnswer = resolve; }));
   open();
   act(() => suggestion('Show me an automatic car').click());

   expect(container.querySelector('input').disabled).toBe(true);
   expect(suggestion('How do I list my car?').disabled).toBe(true);
   expect(container.textContent).toContain('Finding the best match');

   await act(async () => resolveAnswer('An automatic car is available.'));

   expect(container.textContent).toContain('An automatic car is available.');
   expect(container.querySelector('input').disabled).toBe(false);
   expect(suggestion('How do I list my car?').disabled).toBe(false);
   expect(askCarAssistant).toHaveBeenCalledTimes(1);
});

test('shows a friendly error when the assistant request fails', async () => {
   jest.spyOn(console, 'error').mockImplementation(() => {});
   askCarAssistant.mockRejectedValue(new Error('Network unavailable'));
   open();
   await act(async () => suggestion('How do I list my car?').click());

   expect(container.textContent).toContain('I could not reach the car assistant.');
   expect(container.querySelector('input').disabled).toBe(false);
});

test('keeps favorites local and renders a router-based car link', () => {
   open();
   act(() => suggestion('Show my favorite cars').click());

   expect(askCarAssistant).not.toHaveBeenCalled();
   const carLink = container.querySelector('a');
   expect(carLink.textContent).toBe('Family car');
   expect(carLink.getAttribute('href')).toBe('/carslist?car=7');
   act(() => carLink.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })));
   expect(container.querySelector('section')).toBeNull();
});

test('scrolls only the conversation as messages are added', () => {
   open();
   const conversation = container.querySelector('[role="log"]');
   Object.defineProperty(conversation, 'scrollHeight', { configurable: true, value: 800 });
   const scrollPage = jest.spyOn(window, 'scrollTo').mockImplementation(() => {});
   act(() => suggestion('Show my favorite cars').click());

   expect(conversation.scrollTop).toBe(800);
   expect(scrollPage).not.toHaveBeenCalled();
});

test('adapts to the keyboard viewport and removes its listeners on close', () => {
   const viewport = new EventTarget();
   viewport.height = 300;
   viewport.offsetTop = 0;
   const removeListener = jest.spyOn(viewport, 'removeEventListener');
   Object.defineProperty(window, 'visualViewport', { configurable: true, value: viewport });
   open();
   const assistant = container.querySelector('aside');

   expect(assistant.style.getPropertyValue('--assistant-viewport-height')).toBe('300px');
   expect(assistant.getAttribute('data-compact')).toBe('true');
   expect(assistant.style.getPropertyValue('--assistant-keyboard-offset')).toBe(`${Math.max(0, window.innerHeight - 300)}px`);

   viewport.height = 600;
   act(() => viewport.dispatchEvent(new Event('resize')));
   expect(assistant.style.getPropertyValue('--assistant-viewport-height')).toBe('600px');
   expect(assistant.getAttribute('data-compact')).toBe('false');

   act(() => container.querySelector('[aria-label="Close AI assistant"]').click());
   expect(removeListener).toHaveBeenCalledWith('resize', expect.any(Function));
   expect(removeListener).toHaveBeenCalledWith('scroll', expect.any(Function));
   expect(assistant.style.getPropertyValue('--assistant-viewport-height')).toBe('');
});
