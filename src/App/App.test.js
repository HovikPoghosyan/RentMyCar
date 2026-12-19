import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { useLocation } from 'react-router-dom';
import GeminiAssistant from 'components/features/GeminiAssistant/GeminiAssistant';
import App from './App';

jest.mock('react-router-dom', () => ({
   useLocation: jest.fn(),
   Outlet: () => <main>Page content</main>,
}), { virtual: true });
jest.mock('aos', () => ({ init: jest.fn() }));
jest.mock('components/Layouts/Header/Header', () => () => <header>Header</header>);
jest.mock('components/Layouts/Footer/Footer', () => () => <footer>Footer</footer>);
jest.mock('components/features/LoadingCircle/LoadingCircle', () => () => null);
jest.mock('components/features/GeminiAssistant/GeminiAssistant', () => jest.fn(() => <aside>AI assistant</aside>));

let container;
let root;
const originalActEnvironment = global.IS_REACT_ACT_ENVIRONMENT;

beforeEach(() => {
   global.IS_REACT_ACT_ENVIRONMENT = true;
   GeminiAssistant.mockImplementation(() => <aside>AI assistant</aside>);
   container = document.createElement('div');
   document.body.appendChild(container);
   root = createRoot(container);
});

afterEach(() => {
   act(() => root.unmount());
   container.remove();
   global.IS_REACT_ACT_ENVIRONMENT = originalActEnvironment;
   jest.clearAllMocks();
});

test.each(['/login', '/signup', '/login/', '/signup/', '/LOGIN', '/SignUp'])('does not mount the assistant on %s', pathname => {
   useLocation.mockReturnValue({ pathname });
   act(() => root.render(<App />));

   expect(container.querySelector('aside')).toBeNull();
   expect(GeminiAssistant).not.toHaveBeenCalled();
   expect(container.querySelector('main').textContent).toBe('Page content');
});

test.each(['/carslist', '/mycars', '/'])('keeps the assistant available on %s', pathname => {
   useLocation.mockReturnValue({ pathname });
   act(() => root.render(<App />));

   expect(container.querySelector('aside').textContent).toBe('AI assistant');
});

test('removes the assistant when navigating to an authentication page', () => {
   useLocation.mockReturnValue({ pathname: '/carslist' });
   act(() => root.render(<App />));
   expect(container.querySelector('aside')).not.toBeNull();

   useLocation.mockReturnValue({ pathname: '/login' });
   act(() => root.render(<App />));
   expect(container.querySelector('aside')).toBeNull();
});
