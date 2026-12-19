# BadgerDoc Fact-Checker Frontend

Life Sciences document comparison and fact-checking application.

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