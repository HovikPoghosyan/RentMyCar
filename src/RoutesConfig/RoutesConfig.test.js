import { createBrowserRouter } from 'react-router-dom';
import routesConfig from './RoutesConfig';

// CRA's Jest resolver cannot resolve this version's package exports.
jest.mock('react-router-dom', () => ({
   createBrowserRouter: jest.fn(() => ({})),
}), { virtual: true });
jest.mock('./RouteLayout', () => () => null);

const originalPublicUrl = process.env.PUBLIC_URL;

afterEach(() => {
   if (originalPublicUrl === undefined) {
      delete process.env.PUBLIC_URL;
   } else {
      process.env.PUBLIC_URL = originalPublicUrl;
   }
   jest.clearAllMocks();
});

test.each([
   ['https://hovikpoghosyan.github.io/RentMyCar/', '/RentMyCar'],
   ['/RentMyCar', '/RentMyCar'],
   ['', '/'],
])('uses basename %s for the deployment URL', (publicUrl, basename) => {
   process.env.PUBLIC_URL = publicUrl;

   routesConfig();

   expect(createBrowserRouter).toHaveBeenCalledWith(
      expect.any(Array),
      { basename },
   );
});
