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

## Current authentication baseline

The frontend currently uses HTTP session authentication:
- Requests are sent with `withCredentials: true` by the functional API interceptor.
- The backend session cookie is `JSESSIONID`.
- The interceptor currently navigates to `/login` on HTTP 401.
- `AuthService` calls the current `/auth/login`, `/auth/login/nfc`, `/auth/register`, `/auth/me` and `/auth/logout` paths.
- The client stores a user/session representation in `localStorage` under `incheky-session`.

This is a description of the current implementation, not proof that local storage represents a valid server session. Do not treat it as an authoritative authentication credential. Do not store passwords, session identifiers, access tokens or refresh tokens in localStorage.

## Planned Spring Security work

Spring Security is planned but must not be anticipated as an assumed JWT migration.

Before adapting the frontend to a future security implementation, verify:
- Authentication mechanism (session, HTTP Basic, bearer token or another explicitly implemented mechanism).
- Session creation, persistence, expiration and invalidation behavior.
- Cookie attributes such as Secure, HttpOnly and SameSite, as applicable.
- CORS allowed origins, credentials support and preflight behavior.
- CSRF protection and how the backend expects the token to be obtained and sent.
- Public and protected endpoints, role/authority mapping and error responses.
- Login/logout semantics and behavior after session expiration.

Keep `withCredentials: true` and the existing session flow unless the implemented backend contract explicitly changes. Do not introduce JWT, token refresh logic, localStorage tokens, or cookie workarounds without evidence from backend code and an approved migration.

Never disable CSRF, weaken CORS, broaden public endpoints or bypass backend authorization to resolve a frontend error.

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
