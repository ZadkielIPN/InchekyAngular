---
name: incheky-routing
description: Use when adding or changing Angular routes, standalone lazy loading, route guards, role restrictions, navigation menus, redirects, or access behavior in InchekyAngular.
---

# Incheky Routing and Navigation

## Objective

Maintain predictable navigation and role-aware user experience in Incheky. Preserve the existing standalone route architecture and verify every route change against its consumers and backend permissions.

## Current routing conventions

- Routes are defined in `src/app/app.routes.ts`.
- The application uses standalone components and lazy component loading with `loadComponent` where appropriate.
- Authentication and role checks use functional guards:
  - `authGuard` checks the current AuthService authentication state.
  - `roleGuard(roles)` checks whether the current user has one of the allowed roles.
- Current role identifiers include `ADMINISTRADOR`, `CAJERO` and `CLIENTE`.
- The application shell/layout is used for authenticated areas.

Treat these as current conventions and inspect the current route file before editing; do not assume the route list has not evolved.

## Route design

- Keep route declarations explicit and organized by feature.
- Use lazy loading for feature areas when it improves initial loading and matches existing patterns.
- Prefer route-level metadata for titles, breadcrumbs or access declarations only when the application has a consistent consumer for that metadata.
- Keep path segments stable and descriptive. Avoid accidental changes to existing URLs.
- Define a deliberate fallback/not-found behavior when the application architecture supports it.
- Use route redirects intentionally and avoid redirect loops.
- Keep route parameters and query parameters typed/validated at the feature boundary.

## Authentication and roles

- Apply `authGuard` to authenticated areas and `roleGuard` to role-restricted areas, following the existing architecture.
- Pass exact role identifiers from the domain contract; do not create near-duplicate role names or assume casing.
- Ensure the navigation menu reflects the same role-based user experience as the route definitions.
- Handle unauthorized navigation with a sensible destination and preserve the intended return URL only if the existing auth flow supports it safely.
- Do not interpret frontend guards as security enforcement. Backend endpoints must independently enforce authentication and authorization.
- JWT bearer authentication is the approved target for the backend, but the current client may still use HttpSession/JSESSIONID. Do not switch guards or auth state based on this decision alone; adapt only after the backend migration and generated OpenAPI contract are implemented and coordinated. Guards remain UX controls, never authorization boundaries.

## Navigation UI

- Keep menu links and route paths synchronized.
- Use RouterLink for internal navigation and buttons for actions.
- Avoid nested anchors or buttons.
- Ensure keyboard accessibility, visible focus and responsive menu behavior.
- Do not expose actions solely by hiding a link; the backend must protect the operation.

## Safe change workflow

1. Inspect `app.routes.ts`, relevant guards, AuthService, layout/navigation component and affected feature components.
2. Identify all links, redirects, deep links and tests that depend on the route.
3. Verify role names and authorization requirements against backend controllers/security configuration when available.
4. Make the smallest route change.
5. Test allowed, unauthenticated and forbidden navigation paths.
6. Verify lazy-loaded components resolve and no route shadows another route.
7. Update documentation/tests if public navigation behavior changes.

Do not broaden route access or remove guards as a shortcut for a navigation bug.
