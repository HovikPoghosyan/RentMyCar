# RentMyCar — Global AI Agent Instructions

## 1. Project Context

RentMyCar is a peer-to-peer car rental platform that connects vehicle owners with people who need a car for a short trip or a longer rental period.

The platform allows car owners to list their vehicles and earn money, while renters can browse available cars, compare options, and request bookings.

### Main user roles

- **Guest:** Browse publicly available vehicles and view listing details.
- **Renter:** Search for vehicles, manage bookings, and view rental history.
- **Car owner:** Create and manage vehicle listings, availability, pricing, and booking requests.
- **Administrator:** Manage users, listings, reported content, and platform operations where administrative functionality exists.

### Core product capabilities

- Authentication and user profiles.
- Vehicle listings, images, specifications, and pricing.
- Search, filtering, and sorting.
- Vehicle availability management.
- Booking creation, cancellation, and status management.
- Payments and booking summaries when supported by the backend.
- Reviews and ratings.
- Responsive layouts for desktop, tablet, and mobile.
- Clear loading, empty, success, and error states.

Treat these capabilities as product goals, not proof that every feature already exists. Inspect the repository before implementing or describing any feature as complete.

## 2. Technical Requirements

### Required technology

- React for user interfaces.
- JavaScript using `.js` and `.jsx` files.
- JSX for React components.
- CSS or the styling system already established in the repository.
- The existing package manager, build tool, and dependency versions.

### JavaScript-only rules

- Do not introduce TypeScript.
- Do not create `.ts` or `.tsx` files.
- Do not add TypeScript dependencies or TypeScript configuration.
- Do not use TypeScript-specific syntax or annotations.
- Use ordinary JavaScript objects, functions, arrays, and ES modules.
- Use JSDoc selectively when documenting complex functions or data structures.
- Use runtime validation when data from APIs, forms, or external sources requires validation.

Do not convert existing JavaScript files to TypeScript.

### Dependency management

- Inspect `package.json` before choosing a library or command.
- Prefer existing dependencies over adding new ones.
- Add a dependency only when it provides clear value.
- Avoid unnecessary packages, duplicate libraries, and speculative upgrades.
- Never replace the existing build tool or framework without a compelling requirement.
- Use the package manager indicated by the repository and respect the lockfile.

### Implementation requirements

- Preserve existing behavior unless the requested change requires otherwise.
- Keep implementations focused on the requested task.
- Validate user input and external data appropriately.
- Do not hardcode credentials, API keys, tokens, or other secrets.
- Do not invent backend endpoints, database schemas, or API responses.
- If a backend integration is undefined, inspect the existing service layer and explain any assumptions.
- Never present mock data as real production data.

## 3. Architecture Guidelines

### General principles

Follow the existing architecture whenever possible. For new code, prefer a feature-oriented structure that keeps related components, services, and business logic together.

Separate user interface concerns from business logic and data access.

### Components

Use small, focused, reusable React components.

- Keep components responsible for a clear purpose.
- Extract genuinely reusable UI into shared components.
- Avoid creating abstractions used only once unless they improve clarity.
- Keep components readable and avoid deeply nested conditional JSX.
- Use consistent component and file naming conventions.

### Pages and features

Pages compose the UI for a route or screen. Feature modules contain functionality specific to authentication, vehicles, bookings, payments, reviews, or other domain areas.

Avoid placing the entire application's business logic in `App.jsx` or a single large component.

### Services and data access

- Centralize API communication in a service layer.
- Keep HTTP requests out of presentational components where practical.
- Reuse existing API clients, configuration, and error-handling mechanisms.
- Handle loading, success, empty, and failure states.
- Keep API URLs and environment-dependent settings in appropriate configuration files.
- Never put server-only secrets in client-side environment variables.

### State management

- Use local React state for component-specific interactions.
- Use Context when state genuinely needs to be shared across a related part of the application.
- Use an existing state-management library if the project already has one.
- Avoid unnecessary global state and duplicated sources of truth.
- Keep derived values derived rather than storing redundant state.

### Hooks

- Follow the Rules of Hooks.
- Extract reusable stateful behavior into custom hooks when appropriate.
- Name custom hooks using the `use` prefix.
- Keep hooks focused and easy to understand.
- Do not use hooks to hide unrelated business logic.

### Routing

- Follow the existing routing library and route conventions.
- Keep route definitions organized.
- Protect authenticated and role-specific pages through appropriate authorization mechanisms.
- Do not rely solely on frontend route protection for backend security.

### Styling and assets

- Follow the repository's established styling approach.
- Build responsive interfaces with consistent spacing, typography, colors, and component states.
- Prefer reusable design tokens and shared styles over duplicated values.
- Use meaningful, descriptive image filenames.
- Provide appropriate image alternatives and avoid broken image references.

## 4. Business Rules and Data Integrity

### Vehicle listings

- Validate required vehicle information before submission.
- Validate pricing and other numeric fields.
- Display currency and rental periods clearly.
- Distinguish draft, published, unavailable, and removed listings where those states exist.
- Do not assume that client-provided vehicle data is trustworthy.

### Booking workflow

- Validate booking dates and rental periods.
- Ensure the end date is later than the start date.
- Prevent overlapping confirmed bookings for the same vehicle.
- Treat vehicle availability as a server-authoritative business rule.
- Handle concurrent booking attempts safely on the backend.
- Respect booking status transitions and cancellation rules.
- Display booking status clearly to the renter and owner.

### Payments and security

- Never store raw payment card details in frontend state, local storage, or application logs.
- Use a trusted payment provider and backend-controlled payment workflows.
- Do not mark a payment as successful based only on a frontend response.
- Enforce authentication, authorization, and ownership checks on the backend.
- Do not expose personal information unnecessarily.

## 5. Code Quality Standards

### Readability

- Write clear, descriptive variable and function names.
- Prefer small functions with one responsibility.
- Avoid unnecessary nesting and deeply complex conditional expressions.
- Remove dead code, unused imports, and unnecessary console statements.
- Avoid duplicated logic when a shared implementation improves maintainability.
- Prefer straightforward solutions over clever but difficult-to-maintain code.
- Add comments to explain non-obvious reasoning, not obvious statements.

### React quality

- Use stable, meaningful keys when rendering lists.
- Avoid mutating React state directly.
- Use immutable state updates.
- Avoid unnecessary effects and duplicated derived state.
- Keep effect dependencies correct.
- Prevent unnecessary rerenders when optimization is justified by evidence.
- Clean up subscriptions, event listeners, and timers when needed.
- Avoid using array indexes as keys when items can be reordered or removed.

### Error handling

- Handle expected failures explicitly.
- Show user-friendly error messages.
- Avoid silently swallowing unexpected errors.
- Do not expose sensitive internal errors to users.
- Keep detailed diagnostic information out of production UI.
- Handle network failures and unexpected API response shapes appropriately.

### Accessibility

- Use semantic HTML elements.
- Provide labels for form controls.
- Support keyboard navigation.
- Maintain visible focus indicators.
- Use sufficient text and control contrast.
- Provide meaningful alternative text for informative images.
- Do not communicate status using color alone.
- Use ARIA attributes when native HTML semantics are insufficient.

### Responsive design

- Support mobile, tablet, and desktop layouts.
- Avoid unnecessary horizontal scrolling.
- Ensure buttons, forms, navigation, and dialogs work on touch devices.
- Check realistic content lengths and loading states.
- Avoid fixed dimensions that break ordinary viewport sizes.

## 6. Testing Requirements

- Follow the test framework already configured in the repository.
- Add or update tests for meaningful behavior changes.
- Test important utility functions and business rules.
- Cover booking validation, date boundaries, invalid inputs, and relevant state transitions.
- Test loading, empty, success, and failure states for critical user flows.
- Prefer behavior-focused tests over tests coupled to implementation details.
- Add integration or end-to-end tests for critical workflows when the existing setup supports them.
- Do not claim tests passed without actually running them.

For booking functionality, prioritize tests for invalid dates, unavailable vehicles, overlapping bookings, and booking status changes.

## 7. Performance Standards

- Avoid unnecessary API calls and repeated data fetching.
- Use pagination or appropriate list-loading strategies for large collections.
- Optimize large images and use suitable image formats.
- Avoid expensive computations during rendering unless necessary.
- Use memoization only when it provides a measurable or clear benefit.
- Lazy-load routes or heavy components when appropriate.
- Avoid adding large dependencies for small features.

## 8. Security Standards

- Never commit secrets or credentials.
- Treat user input and API responses as untrusted.
- Avoid unsafe HTML rendering.
- Validate and sanitize input at the appropriate system boundaries.
- Use secure authentication and session handling consistent with the backend.
- Do not trust frontend checks as a replacement for server-side authorization.
- Avoid logging tokens, passwords, payment details, or sensitive personal information.
- Review security implications before adding authentication, upload, payment, or authorization logic.

## 9. AI Agent Workflow

Before making changes:

1. Inspect the repository structure and relevant files.
2. Read `package.json` and identify the available scripts.
3. Check the existing coding style, components, services, routing, and state management.
4. Identify the smallest set of files needed for the task.
5. Understand the current behavior before changing it.

While implementing:

1. Follow existing conventions and architecture.
2. Use JavaScript only.
3. Make focused, incremental changes.
4. Reuse existing functionality where appropriate.
5. Avoid unrelated refactoring.
6. Preserve backward compatibility unless the task requires otherwise.
7. Never overwrite user changes without understanding their purpose.

After implementing:

1. Review the changes for correctness and unintended side effects.
2. Run relevant tests and available lint, format, or build commands.
3. Fix regressions introduced by the changes.
4. Review accessibility, responsive behavior, error handling, and security implications as relevant.
5. Report which files changed and which verification commands were actually run.
6. Clearly identify remaining risks, missing backend functionality, or unverified assumptions.

If a verification command cannot run, explain why rather than claiming success.

## 10. Definition of Done

A task is complete when:

- The requested behavior is implemented.
- The solution follows the existing architecture.
- Only JavaScript and JSX are used for application code.
- Input validation and error handling are appropriate.
- Existing behavior remains intact unless intentionally changed.
- Relevant tests pass, or failures and limitations are reported.
- Available lint, formatting, and build checks are performed when appropriate.
- No secrets or unrelated files are introduced.
- The final response summarizes the implementation and verification results.

## 11. Communication Standards

- Explain technical decisions clearly and concisely.
- State assumptions when requirements are incomplete.
- Ask for clarification only when a missing detail materially blocks a correct implementation.
- Do not invent completed features, test results, API contracts, or infrastructure.
- Mention important trade-offs and limitations.
- Prefer maintainable, production-minded solutions over unnecessary complexity.
