---
name: incheky-forms
description: Use when creating, reviewing, validating, testing, or refactoring forms in the InchekyAngular application, including login, registration, products, sales, suppliers, purchases, and other feature forms.
---

# Incheky Forms

## Objective

Build forms that are typed, accessible, predictable and consistent with Incheky's Angular architecture. Validate input for usability while treating the backend as the authority for business rules and persisted data.

## Inspect before implementation

Before changing a form:
- Inspect the component, template, service, request DTO/model and all callers.
- Inspect the corresponding backend request DTO, validation annotations, controller behavior and error response when available.
- Check the installed Angular version and existing form approach in the feature.
- Review nearby tests and shared UI patterns.
- Identify whether the form creates, edits, filters or submits a multipart payload; these cases have different requirements.

Never invent required fields, limits, enum values, defaults or validation rules. Confirm them from the backend contract or label unresolved assumptions.

## Choose the form model

- Use Reactive Forms for multi-field forms, dynamic controls, cross-field validation, complex validation, reusable form logic or forms that need explicit programmatic control.
- Use template-driven forms for genuinely simple forms when that is already the feature's established and maintainable approach.
- Do not migrate a working form solely to standardize the entire application on one forms API.
- Keep form state and business operations separate. Components coordinate user interaction; feature services perform API operations.
- Prefer typed reactive forms and explicit DTO mapping. Do not pass raw form values to the API when the request contract differs.
- Use Signals for UI state such as submitting, selected options, dialog visibility or derived presentation state. Do not force Signals to replace Angular Forms' own control state.

## Validation and data handling

- Match client-side validators to verified backend constraints: required fields, lengths, ranges, formats and cross-field rules.
- Keep validation messages concise, specific and associated with the relevant control.
- Show validation feedback after the user has interacted with a control or after a submit attempt; avoid displaying every error on initial render.
- Normalize values only when the API contract requires it. Do not silently alter user-entered business data.
- Handle nullable, optional and default values explicitly when mapping form values to request DTOs.
- Use appropriate numeric/date parsing and avoid floating-point calculations for monetary business logic when the value is sent as money.
- For edit forms, distinguish untouched fields, omitted fields, explicit nulls and empty strings according to the endpoint's semantics.
- Client validation improves UX; backend validation remains mandatory.

## Submission lifecycle

- Prevent duplicate submissions while a request is pending.
- Disable only controls/actions that should not be changed during submission; preserve usable navigation where appropriate.
- Set and clear submitting state reliably on success, error and cancellation (for example, with RxJS `finalize()`).
- On success, follow the feature's established navigation, dialog and notification behavior.
- On failure, preserve entered values unless there is a clear security or product reason not to.
- Map known backend validation errors to fields when the response contract supports it; otherwise show a safe general message.
- Distinguish validation, unauthenticated (401), forbidden (403), network and server failures. Do not treat every failure as a field error.
- Do not expose stack traces, SQL details, filesystem paths or sensitive server messages to users.

## Files and multipart forms

- Verify exact multipart part names, content types and backend DTO expectations.
- Use `FormData` for multipart requests and let the browser set the multipart Content-Type boundary; do not set that header manually.
- Validate file selection for usability, but enforce file type, size and content checks on the server too.
- Do not trust client filenames or paths and do not place file bytes or secrets in localStorage.
- Keep file replacement/removal semantics consistent with the backend contract.

## Accessibility and UX

- Associate every input with a visible or accessible label.
- Use the correct input type, autocomplete hints and semantic buttons.
- Provide keyboard-operable controls, visible focus, accessible error text and status announcements where appropriate.
- Do not rely on color alone to communicate invalid, successful or disabled states.
- Preserve responsive behavior and reuse the project's Bootstrap 5 and existing styles.
- Use clear submit/cancel labels and communicate when a form is processing.

## Testing

Add or update tests for:
- Initial values and edit-mode mapping.
- Required and boundary validation, including cross-field rules where present.
- Invalid submission not calling the service.
- Valid submission sending the exact DTO or multipart parts.
- Pending state and duplicate-submit prevention.
- Successful submission behavior.
- Backend validation errors, network failures, 401 and 403 where relevant.
- Preserving entered values after a failed submission.
- Accessible labels and validation feedback when supported by the test setup.

Use the repository's installed test runner and conventions. Do not claim tests passed unless they were run.

## Completion checklist

1. Backend constraints and request contract verified, or assumptions clearly identified.
2. Form model chosen for the actual complexity and existing feature.
3. Typed DTO mapping and validation implemented.
4. Loading, success and failure states handled.
5. Accessibility and responsive behavior preserved.
6. Tests updated and relevant checks run.
7. No unrelated form migrations or dependency additions.
