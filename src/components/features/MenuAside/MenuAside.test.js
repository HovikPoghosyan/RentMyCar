import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { useDispatch, useSelector } from 'react-redux';
import MenuAside from './MenuAside';

jest.mock('react-redux', () => ({
   useDispatch: jest.fn(),
   useSelector: jest.fn(),
}), { virtual: true });
jest.mock('store/modules/menuReducer', () => ({
   setSelectedValues: jest.fn(),
   getModels: jest.fn(),
   getCountries: jest.fn(),
}));
jest.mock('store/modules/userReducer', () => ({ signOut: jest.fn() }));
jest.mock('components/commons/MenuRowHOC/MenuRowHOC', () => ({ title, isOpen }) => (
   <div data-menu-row={title} data-expanded={String(isOpen)}>{title}</div>
));

let container;
let root;
let state;
const originalMatchMedia = window.matchMedia;
const originalActEnvironment = global.IS_REACT_ACT_ENVIRONMENT;

beforeEach(() => {
   global.IS_REACT_ACT_ENVIRONMENT = true;
   state = {
      menu: { countries: [{ county: 'Country', cities: [] }], models: [{ brand: 'Brand', models: [] }] },
      list: { selectedCar: null, isAddCarPopupOpen: false, editingCar: null },
   };
   useDispatch.mockReturnValue(jest.fn());
   useSelector.mockImplementation(selector => selector(state));
   window.matchMedia = jest.fn(() => ({ matches: false }));
   container = document.createElement('div');
   document.body.appendChild(container);
   root = createRoot(container);
   act(() => root.render(<MenuAside />));
});

afterEach(() => {
   act(() => root.unmount());
   container.remove();
   window.matchMedia = originalMatchMedia;
   global.IS_REACT_ACT_ENVIRONMENT = originalActEnvironment;
   jest.clearAllMocks();
});

const toggle = () => container.querySelector('button');
const aside = () => container.querySelector('aside');
const clickToggle = () => act(() => toggle().click());
const mouseEnter = () => act(() => aside().dispatchEvent(new MouseEvent('mouseover', { bubbles: true })));
const mouseLeave = () => act(() => aside().dispatchEvent(new MouseEvent('mouseout', { bubbles: true })));

test('opens and closes with a tap without requiring hover', () => {
   expect(toggle().getAttribute('aria-expanded')).toBe('false');
   expect(toggle().getAttribute('aria-label')).toBe('Open menu');
   expect(document.getElementById(toggle().getAttribute('aria-controls'))).not.toBeNull();

   clickToggle();

   expect(toggle().getAttribute('aria-expanded')).toBe('true');
   expect(toggle().getAttribute('aria-label')).toBe('Close menu');
   expect(container.querySelector('[data-menu-row="Models"]').getAttribute('data-expanded')).toBe('true');

   clickToggle();

   expect(toggle().getAttribute('aria-expanded')).toBe('false');
});

test('does not rely on emulated touch hover', () => {
   mouseEnter();
   expect(toggle().getAttribute('aria-expanded')).toBe('false');

   clickToggle();
   mouseLeave();
   expect(toggle().getAttribute('aria-expanded')).toBe('true');
});

test('preserves desktop hover opening and closing', () => {
   window.matchMedia.mockReturnValue({ matches: true });

   mouseEnter();
   expect(toggle().getAttribute('aria-expanded')).toBe('true');

   mouseLeave();
   expect(toggle().getAttribute('aria-expanded')).toBe('false');
});

test('keeps a toggled menu open when the pointer leaves', () => {
   window.matchMedia.mockReturnValue({ matches: true });
   clickToggle();
   mouseLeave();

   expect(toggle().getAttribute('aria-expanded')).toBe('true');
});

test('Escape closes the menu and returns focus to its toggle', () => {
   clickToggle();
   act(() => aside().dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })));

   expect(toggle().getAttribute('aria-expanded')).toBe('false');
   expect(document.activeElement).toBe(toggle());
});

test.each([
   ['isAddCarPopupOpen', true],
   ['editingCar', { id: 1 }],
   ['selectedCar', { id: 1 }],
])('does not open while %s blocks the menu', (key, value) => {
   state.list[key] = value;
   act(() => root.render(<MenuAside />));
   window.matchMedia.mockReturnValue({ matches: true });

   mouseEnter();
   clickToggle();

   expect(toggle().disabled).toBe(true);
   expect(toggle().getAttribute('aria-expanded')).toBe('false');
});
