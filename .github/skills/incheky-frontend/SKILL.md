---
name: incheky-frontend
description: Use when creating, reviewing, refactoring, or debugging Angular frontend code in InchekyAngular, including components, templates, Signals, services, TypeScript, forms, styling, accessibility, and maintainability.
---

# Incheky Frontend Development

## Objective

Develop and improve the Incheky Angular frontend with maintainable, accessible, typed, secure-by-default code. Do not copy existing patterns blindly: inspect them, identify their trade-offs, and prefer a better approach when it is compatible with the project.

## Required context inspection

Before making changes, inspect the relevant files and their callers. For broad work, review:
- `package.json`, `angular.json`, `tsconfig.json` and relevant test configuration.
- `src/app/app.config.ts` and `src/app/app.routes.ts`.
- Related feature components, templates, services, models and tests.
- `src/styles.css` and existing component styles when changing UI.

The project currently uses standalone Angular components, Angular Signals, functional providers/interceptors/guards, RxJS, TypeScript, Bootstrap 5 and Bootstrap Icons. Verify installed versions before relying on version-specific APIs.

## Angular and component architecture

- Prefer standalone components and functional APIs already used by the application.
- Use `inject()` for dependency injection where it improves consistency with the current code.
- Keep components focused on view state and user interaction; place HTTP and reusable business operations in services.
- Avoid oversized components and duplicated feature logic. Extract shared behavior only when reuse or clarity justifies it.
- Use `input()`, `output()`, model inputs or other modern Angular APIs when supported by the installed Angular version and appropriate to the use case.
- Do not introduce NgModules or legacy patterns without a concrete compatibility reason.

## State and reactivity

- Use `signal()` for mutable local state that the template or other reactive computations consume.
- Use `computed()` for derived state rather than manually synchronizing duplicate values.
- Use `effect()` only for side effects that genuinely need reactive tracking; do not use it as a replacement for ordinary event handlers or derived state.
- Keep plain fields for values that do not need to trigger rendering.
- Prefer readonly signal exposure when consumers should not mutate service state.
- For RxJS HTTP flows, handle completion and errors deliberately. Use operators such as `finalize()` when cleanup must happen on success, error or cancellation.
- Avoid nested subscriptions when a composed RxJS pipeline or signal interop provides clearer lifecycle behavior.

## TypeScript and models

- Prefer explicit domain interfaces, unions and enums from `src/app/core/models/api.models.ts`.
- Avoid `any`, unsafe type assertions and broad `Record<string, unknown>` where a known DTO can be modeled.
- Distinguish request DTOs, response DTOs and UI-only view models when their shapes differ.
- Do not invent backend fields or infer optionality from a form. Verify the backend DTO or existing API response first.
- Preserve nullability and handle absent values explicitly.

## Templates and forms

- Prefer Angular control flow `@if`, `@for`, `@switch`, and stable tracking expressions.
- Keep templates readable; move nontrivial transformations and business rules into typed component code or utilities.
- Use semantic HTML. Use `button` for actions and anchors/RouterLink for navigation. Never nest interactive elements.
- Associate labels and controls, expose validation messages, and preserve keyboard navigation.
- Use reactive forms or template-driven forms based on the existing feature and complexity; do not migrate a whole feature without a clear benefit.
- Validate at the client for usability, but never treat client validation as a substitute for backend validation.

## Services and errors

- Reuse the central `ApiService` and feature services rather than calling `HttpClient` inconsistently from many components.
- Keep API paths and payload construction in services.
- Model loading, empty, success and error states explicitly.
- Show useful user-facing messages without leaking internal stack traces, secrets or sensitive server details.
- Ensure loading state is reset on errors as well as successful completion.
- Avoid swallowing errors unless the behavior is intentional and documented.

## Styling and UX

- Reuse Bootstrap 5, Bootstrap Icons, existing CSS conventions and variables from `src/styles.css`.
- Preserve the Incheky visual identity and responsive behavior.
- Avoid inline styles for substantial styling and avoid adding a CSS framework.
- Ensure sufficient contrast, visible focus, responsive layouts and accessible status feedback.
- Correct malformed HTML and encoding issues when touching affected content, without broad unrelated redesigns.

## Environment and security

- Use the environment configuration for API base URLs.
- Development currently uses `http://localhost:8080/api`.
- Production currently uses the configured Azure App Service URL in `environment.prod.ts`; do not replace it without explicit approval.
- Do not place credentials, secrets, tokens or session cookies in source control or browser storage.
- Treat browser-stored user/role data as display state only, not authoritative authorization.
- Backend authorization is mandatory even when the UI hides controls or route guards block access.

## Future Spring Security integration

Spring Security is planned for the backend. Do not assume that its introduction requires JWT or a frontend authentication rewrite.

Before changing the client authentication flow, inspect the implemented backend configuration and verify the actual authentication mechanism, session behavior, cookie attributes, CORS, CSRF, endpoint authorization, role mapping, login/logout semantics and expiration behavior. Preserve the current HttpSession/JSESSIONID flow until the backend implementation explicitly changes it. Never disable CSRF or weaken backend security to work around a frontend issue.

## Refactoring workflow

1. State the observed issue and the impact.
2. Inspect the relevant implementation and consumers.
3. Propose the smallest coherent improvement.
4. Preserve public behavior unless a change is intentional and explained.
5. Update or add tests for changed behavior.
6. Run relevant checks and report their actual result.
7. Mention remaining risks or unverified assumptions.

Do not perform unrelated formatting, dependency upgrades, route changes or API migrations as incidental cleanup.
