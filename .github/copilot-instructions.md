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

- La arquitectura objetivo aprobada para Incheky es Spring Security con JWT bearer access tokens para endpoints protegidos.
- Esto es una decisión de arquitectura, no una afirmación de que la migración ya esté desplegada. El baseline actual históricamente usa HttpSession/JSESSIONID y el interceptor con withCredentials: true; verifica el backend y el contrato OpenAPI antes de cambiarlo.
- Hasta que el backend implemente y publique el contrato JWT, conserva el flujo actual sin enviar tokens especulativos.
- Después del cutover, usa access tokens de vida corta solo en memoria y nunca guardes access/refresh tokens en localStorage o sessionStorage.
- No inventes endpoints de login, NFC, refresh, logout o usuario actual. Consume el contrato generado por Spring Boot.
- La solución de renovación del navegador debe resolver explícitamente los dominios reales de Azure, SameSite, cookies HttpOnly/Secure, CORS y CSRF; evalúa BFF o dominios same-site cuando corresponda.
- Usa interceptor funcional con Bearer solo hacia el origen API previsto, renovación single-flight y reintento acotado. Diferencia 401 de 403.
- Guards y datos de rol en frontend son UX; el backend autoriza cada operación protegida.
- Para cambios de autenticación consulta .github/skills/incheky-api-contract/SKILL.md y CROSS_CLIENT_COORDINATION.md; actualiza pruebas junto con el flujo.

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
