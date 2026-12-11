---
name: incheky-api-contract
description: Use when integrating Angular with the Incheky Spring Boot API, changing HTTP services or DTOs, handling sessions, errors, uploads, downloads, CORS, CSRF, or backend authentication contracts.
---

# Incheky API Contract

## Objective

Keep the Angular client aligned with the actual Incheky Spring Boot API. The backend contract is the source of truth. Never invent endpoint paths, request fields, response properties, status codes or authentication behavior.

## Inspect before changing

For every API-related task:
1. Inspect the frontend service, model, caller and tests.
2. Inspect the corresponding backend controller, request/response DTO, validation annotations, service behavior and security configuration when available.
3. Verify HTTP method, path, path/query parameters, request content type, multipart part names, response type, status codes and error body.
4. If backend code is unavailable, ask for the relevant controller/DTO or clearly label assumptions. Do not silently guess.

## Frontend API structure

- Reuse `src/app/core/services/api.service.ts` as the shared HTTP abstraction where appropriate.
- Keep feature-specific endpoint methods in feature services such as `ProductService`.
- Keep shared API types in `src/app/core/models/api.models.ts`, unless a feature-only DTO belongs beside its feature.
- Use typed `HttpClient` calls and correct response types. Use `responseType: 'blob'` for binary downloads and the exact response type expected by the backend.
- Build query parameters with `HttpParams`; omit only parameters whose absence is permitted by the backend.
- For multipart requests, match exact backend part names and content types. Do not manually set a multipart Content-Type header; let the browser generate the boundary.
- Do not change an endpoint contract only to make the current frontend code compile.

## Authentication: approved JWT target, not-yet-migrated baseline

The approved target is JWT bearer access-token authentication with Spring Security. The current frontend/backend implementation may still use HttpSession/JSESSIONID; inspect both before every change and do not pretend the target has already shipped.

Until backend implementation and generated OpenAPI prove the new contract, preserve the existing working session flow. Once the JWT contract is released:
- Use only actual backend-documented login, standard/NFC login, refresh, logout and current-user paths and DTOs.
- Attach a short-lived access token through Authorization: Bearer only to the configured API origin and only when required.
- Keep the access token in memory; never store access or refresh tokens, passwords or session identifiers in localStorage/sessionStorage. The existing incheky-session user/display record is not an authentication credential.
- Do not design token issuance, refresh semantics or endpoint paths independently of the backend.
- The backend Plan must resolve how Angular receives/renews credentials. Evaluate the current Azure Static Web Apps/App Service origin relationship, same-site custom domains or BFF, HttpOnly/Secure refresh cookies, SameSite, third-party-cookie behavior, exact CORS and CSRF requirements before choosing a browser transport.
- If refresh uses an HttpOnly cookie, send credentials only where required, implement the backend-defined CSRF defense and coordinate refresh/logout behavior. Do not assume CORS is a CSRF defense.
- Implement single-flight refresh, bounded retry, and clear handling of 401 (unauthenticated) versus 403 (forbidden). Never create an infinite refresh/retry loop.
- Route guards and role checks remain UX controls only; the backend must authorize each protected operation.
- Update tests and generated-contract verification together with the authentication flow. Never disable security controls to make a request succeed.

## Errors and resilience

- Distinguish network failures (`status === 0`), authentication failures (401), authorization failures (403), missing routes (404), validation failures (400/422) and server failures (5xx).
- Map known backend error DTOs to safe user-facing messages.
- Do not assume every error body is a JSON object; inspect its content type and actual shape.
- Avoid redirect loops and avoid redirecting on 403 unless the product behavior explicitly requires it.
- Ensure loading and pending states are reset on success, error and cancellation.
- Do not swallow errors without an intentional UX reason.

## Contract change checklist

When backend API behavior changes:
1. Document the old and new method/path/payload/response/auth behavior.
2. Update TypeScript DTOs and service methods.
3. Update all feature consumers and mocks.
4. Update tests for success and failure cases.
5. Verify CORS, cookies and CSRF in a real integration environment when relevant.
6. Report any backend assumptions that could not be verified.

## Security boundary

Route guards, role checks and hidden buttons are UX controls only. The backend must independently enforce permissions for every protected endpoint and resource. Never expose secrets or rely on client-supplied role values to authorize operations.
