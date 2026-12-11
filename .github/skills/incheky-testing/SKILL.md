---
name: incheky-testing
description: Use when creating, updating, debugging, or reviewing frontend tests for Angular components, services, guards, interceptors, utilities, forms, routing, or RxJS behavior in InchekyAngular.
---

# Incheky Frontend Testing

## Objective

Create reliable tests that verify user-visible behavior and important application logic without depending on a live backend or external infrastructure.

## Existing test setup

Inspect the current configuration before writing tests. The repository currently uses:
- Vitest and `vitest/globals`.
- Angular CLI test builder `@angular/build:unit-test`.
- `jsdom` as the DOM environment.
- TypeScript test configuration in `tsconfig.spec.json`.
- Test files named `*.spec.ts`.

Existing test areas include app bootstrap, ticket document utilities, login, sales form and product form. Confirm current scripts and installed APIs in `package.json` and `angular.json`; do not substitute Jasmine/Karma patterns unless the configuration has changed.

## Test principles

- Test behavior and observable outcomes, not private implementation details.
- Keep tests deterministic, isolated and readable.
- Avoid real HTTP calls, production services, live databases, Azure resources or external services.
- Use Angular testing utilities and HTTP testing facilities compatible with the installed Angular version.
- Mock service boundaries where appropriate; use HTTP testing when the HTTP contract itself is under test.
- Do not add a new test framework or dependency without a concrete need.
- Do not claim a test passed unless it was executed and its result observed.

## Component tests

Cover relevant cases:
- Initial rendering and default state.
- User interactions and emitted outputs/navigation.
- Loading, success, empty and error states.
- Form validation, invalid submission and valid submission.
- Role-dependent UI where applicable.
- Accessibility-relevant behavior such as labels and disabled states.

Prefer querying by accessible roles, labels or stable user-facing text rather than brittle CSS selectors.

## Services, HTTP and RxJS

- Verify HTTP method, URL, query parameters, request body, headers/credentials when relevant, and response mapping.
- Verify error handling for expected status codes and network failures.
- Verify loading cleanup on success and error, including `finalize()` behavior where used.
- Verify multipart field names and blob response handling when those contracts matter.
- Avoid asserting implementation details that are not part of the service contract.

## Guards, interceptors and routing

- Test authenticated, unauthenticated and role-restricted outcomes.
- Verify 401 and 403 behavior separately.
- Verify credentials behavior when the session-based API contract is involved.
- Ensure route tests do not accidentally depend on localStorage state left by another test.
- Clear or isolate browser storage and restore spies/mocks between tests.

## Fixtures and test data

- Use small, explicit fixtures that match the real TypeScript/backend DTO shape.
- Do not invent fields to satisfy a test. Inspect models and backend DTOs.
- Keep test data free of real credentials, personal data and production secrets.
- Prefer builders/helpers only when they reduce duplication without hiding the test's intent.

## Test quality checklist

Before finishing:
1. Confirm the test describes the intended behavior.
2. Cover at least the relevant success and failure paths.
3. Ensure mocks are reset and tests are independent.
4. Check that async work is awaited or observed.
5. Run the most targeted test command available.
6. Run the broader suite or build when scope warrants it.
7. Report exact commands and actual results, including failures or tests not run.

Never modify production behavior merely to make a weak test pass. If a test exposes a bug, explain the bug and fix the implementation or clarify the expected contract.
