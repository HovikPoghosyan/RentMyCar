# RentMyCar

React frontend for the RentMyCar peer-to-peer car rental platform.

Production URL: https://hovikpoghosyan.github.io/RentMyCar/

## GitHub Pages deployment

The workflow in `.github/workflows/deploy-pages.yml` builds and deploys the frontend on pushes to `main`. It can also be started manually from the repository's **Actions** tab. No generated build files need to be committed.

### One-time GitHub configuration

1. In **Settings → Pages → Build and deployment**, select **GitHub Actions** as the source.
2. Clear the **Custom domain** field and save. The project uses GitHub's free address and has no `public/CNAME` file.
3. Use `https://hovikpoghosyan.github.io/RentMyCar/`. No domain registration or DNS configuration is needed.
4. Under **Settings → Secrets and variables → Actions → Variables**, add `REACT_APP_API_BASE` with the real backend API base URL (including `/api` if your backend requires it). Use an HTTPS backend to avoid mixed-content blocking.
5. If using the Firebase AI assistant, add the `REACT_APP_FIREBASE_*` public configuration values listed in `.env.example`, except the App Check debug settings. Optionally add `REACT_APP_GEMINI_MODEL`; otherwise the existing application default is used. Allow `hovikpoghosyan.github.io` in the relevant Firebase, reCAPTCHA, and App Check domain settings. App Check debugging is disabled in deployment.
6. Ensure the backend allows the origin `https://hovikpoghosyan.github.io` in its CORS configuration.
7. Commit and push these changes to `main`, then check the deployment workflow in **Actions**.

All `REACT_APP_*` values are bundled into public browser JavaScript, even if stored as GitHub secrets. Only use frontend-safe configuration here; never add server credentials, private API keys, or App Check debug tokens. GitHub Actions cannot read your local ignored `.env` file.

### Client-side routes

`npm run build` also copies `build/index.html` to `build/404.html`. GitHub Pages serves this fallback when opening or refreshing routes such as `/RentMyCar/login`, `/RentMyCar/signup`, `/RentMyCar/carslist`, and `/RentMyCar/mycars`, allowing the existing browser router to handle the URL without switching to hash routes. Direct deep links initially receive HTTP 404 from GitHub Pages even though the app renders; this is a static-host limitation, not a server rewrite.

### Deployment limitations

GitHub Pages only hosts static frontend files; it does not host the backend or configure DNS, backend CORS, or Firebase. Missing production configuration can prevent login, vehicle requests, or the assistant from working even when the frontend deploys successfully.

The workflow uses `CI=false` during the production build because the existing code has ESLint warnings. Warnings are still reported and compilation errors still fail the build; warning cleanup is separate from domain integration.

## 🚀 Quick Start

# Install dependencies
npm install

# Create environment file
cp .env.example .env


### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.


## 🛠️ Configuration Files

| File | Purpose | Commit? |
|------|---------|---------|
| `.env` | Your personal credentials | ❌ No (gitignored) |
| `.env.example` | Template for team | ✅ Yes |
| `MCP.config.json` | MCP server configuration | ✅ Yes |
| `figma-tokens.json` | Synced design tokens | ✅ Yes |
| `CLAUDE.md` | Claude AI instructions | ✅ Yes |

## 📚 Additional Resources

### Internal Documentation
- [Code Quality Standards](docs/ai-sdlc/CODE_QUALITY_STANDARDS.md) — Comprehensive coding standards, architecture, testing, and requirements

### External Documentation
- [Model Context Protocol](https://modelcontextprotocol.io/) — MCP specification and guides
- [Figma API Docs](https://www.figma.com/developers/api) — Figma REST API reference
- [Atlassian API Docs](https://developer.atlassian.com/cloud/jira/platform/rest/v2/) — Jira and Confluence APIs

# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:


### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.