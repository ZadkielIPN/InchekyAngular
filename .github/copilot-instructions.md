# Incheky Angular — Copilot Instructions

Estas instrucciones aplican a todo el repositorio del frontend InchekyAngular. Responde en español salvo que el usuario solicite otro idioma. Los identificadores, nombres de APIs, comandos y convenciones técnicas deben conservar su forma original.

## Contexto del proyecto

- Aplicación frontend de Incheky construida con Angular standalone.
- Revisa `package.json`, `angular.json`, `tsconfig*.json` y los archivos afectados antes de proponer cambios. No supongas versiones ni APIs distintas de las instaladas.
- El proyecto usa Angular moderno, TypeScript, RxJS, Bootstrap 5 y Bootstrap Icons. Reutiliza dependencias existentes; no agregues librerías sin justificar su necesidad.
- Prefiere Signals (`signal`, `computed`, `effect` cuando corresponda), APIs funcionales, `inject()`, control flow moderno (`@if`, `@for`, `@switch`) y componentes standalone.
- El código existente puede contener deuda técnica. No la reproduzcas automáticamente: evalúa si existe una solución más simple, segura, mantenible y compatible.

## Reglas de implementación

1. Antes de editar, inspecciona el componente, servicio, modelo, rutas y pruebas relacionados.
2. Mantén cambios acotados al objetivo. No reescribas módulos no relacionados.
3. Usa TypeScript estricto y tipos de dominio. Evita `any`, casts innecesarios y objetos genéricos cuando se conozca el contrato.
4. Mantén la separación entre componentes de presentación, servicios de acceso a datos, modelos, guards, interceptors y utilidades.
5. Maneja estados de carga, éxito, vacío y error. Evita que una excepción o error HTTP deje indicadores de carga activos.
6. Usa accesibilidad semántica: etiquetas asociadas, botones para acciones, enlaces para navegación, estados accesibles y foco visible. No anides elementos interactivos.
7. Conserva el diseño responsive y las variables/estilos existentes en `src/styles.css`. No introduzcas otro framework visual.
8. Conserva UTF-8. No introduzcas texto con mojibake ni escapes incorrectos de acentos.
9. No cambies contratos públicos, rutas, nombres de campos, roles ni formatos de datos sin verificar el backend y los consumidores.
10. No declares que compilación, pruebas o despliegue fueron exitosos si no ejecutaste y verificaste el proceso.

## Estado de autenticación y backend

- El flujo actual usa sesión HTTP con cookie `JSESSIONID` y el interceptor configura `withCredentials: true`.
- El interceptor actual redirige a `/login` ante HTTP 401. Revisa el comportamiento existente antes de alterarlo.
- El frontend conserva datos de sesión/usuario en `localStorage`; esos datos no son prueba autoritativa de autenticación ni autorización.
- Los guards y la visibilidad por rol son controles de experiencia de usuario. El backend debe autorizar cada operación protegida.
- Está prevista la incorporación de Spring Security en el backend. No presupongas que eso implica JWT. No migres a tokens, no elimines cookies ni cambies el flujo de sesión hasta inspeccionar el contrato real implementado.
- Cuando se implemente seguridad, verifica autenticación, sesiones, CORS, CSRF, cookies, expiración y respuestas HTTP en el backend antes de adaptar el cliente. Nunca debilites controles para hacer funcionar el frontend.

## Entornos

- `src/environments/environment.ts` es desarrollo y actualmente apunta a `http://localhost:8080/api`.
- `src/environments/environment.prod.ts` apunta al App Service de Azure configurado para producción. Mantén esa URL salvo petición expresa o decisión aprobada después de verificar el despliegue.
- No hardcodees URLs de API en componentes o servicios de features; usa la configuración central existente.

## Verificación

- Consulta los scripts reales de `package.json`.
- Ejecuta las pruebas o compilación pertinentes cuando el entorno lo permita.
- Si no puedes ejecutarlas, indica exactamente qué quedó sin verificar.
- No actualices dependencias ni archivos de lock como efecto colateral de una tarea sin necesidad.

## Skills especializadas

Consulta las Skills en `.github/skills/` cuando la tarea corresponda:
- `incheky-frontend`: arquitectura, componentes, Signals, TypeScript, estilos y buenas prácticas generales.
- `incheky-api-contract`: integración HTTP, modelos, endpoints, autenticación y contrato backend.
- `incheky-routing`: rutas, guards, roles, navegación y carga diferida.
- `incheky-testing`: pruebas unitarias y de componentes con la configuración existente.
- `incheky-forms`: creación, validación, envío, accesibilidad y pruebas de formularios.

Las instrucciones y Skills son guías de trabajo, no sustituyen la inspección del código actual. Si una regla contradice el código real o una versión instalada, explica el conflicto y prioriza una solución verificada y compatible.


## Coordinación con los otros clientes
- Backend: https://github.com/ZadkielIPN/Incheky (master).
- Angular: https://github.com/ZadkielIPN/InchekyAngular (master).
- Android: https://github.com/ZadkielIPN/InchekyAndroid (main).
- En cambios de contrato, sesión, roles o reglas de negocio, consulta los repositorios afectados y sigue `CROSS_CLIENT_COORDINATION.md`.
- Las Skills no se comunican ni sincronizan automáticamente; declara cualquier repositorio que no hayas podido inspeccionar.
