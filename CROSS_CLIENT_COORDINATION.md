# Incheky — Coordinación entre clientes

Este repositorio forma parte del sistema Incheky junto con:

- Backend Spring Boot (Java): https://github.com/ZadkielIPN/Incheky — rama `master`.
- Frontend Angular: https://github.com/ZadkielIPN/InchekyAngular — rama `master`.
- Cliente Android: https://github.com/ZadkielIPN/InchekyAndroid — rama `main`.

## Fuente de verdad
El backend define y valida el contrato HTTP, los DTOs, reglas de negocio, roles, permisos y comportamiento de sesión. Angular y Android son consumidores y no deben redefinir reglas del servidor. Los modelos de cliente no sustituyen los DTOs ni las pruebas del backend.

## Cambios que requieren coordinación
Coordina los tres repositorios cuando se modifique alguno de estos elementos:
- rutas, métodos HTTP, parámetros, nombres JSON, enums, paginación o códigos de respuesta;
- login, registro, cierre de sesión, sesión actual, cookies, CSRF, CORS, roles o permisos;
- uploads, downloads, nombres multipart, formatos de archivos;
- reglas de precios, promociones, puntos, inventario o ventas que afecten la presentación/solicitud del cliente.

## Procedimiento
1. Inspeccionar la implementación backend real y documentar contrato actual.
2. Localizar consumidores y pruebas en Angular y Android.
3. Describir compatibilidad hacia atrás y archivos afectados antes de editar.
4. Actualizar cada repositorio afectado en ramas/PRs claramente identificados.
5. Añadir pruebas de regresión en cada cliente y pruebas backend adecuadas.
6. Verificar builds y tests disponibles. Declarar explícitamente lo que no se ejecutó.
7. No afirmar que las Skills se comunican automáticamente: Copilot debe tener acceso a cada repositorio o se deben suministrar los archivos relevantes.

## Autenticación

La arquitectura objetivo aprobada es JWT bearer access tokens validados por Spring Security. La implementación actual puede seguir usando HttpSession/JSESSIONID hasta completar el cutover; verifica código y OpenAPI en cada rama y no confundas la decisión con una migración ya desplegada.

- Backend define emisión, claims, validación, refresh, rotación, revocación, logout, respuestas 401/403 y OpenAPI.
- Angular usa access token en memoria; nunca localStorage/sessionStorage para credenciales. La estrategia de refresh debe resolver dominios Azure, BFF/dominios same-site o cookie HttpOnly/Secure, SameSite, CORS y CSRF.
- Android usa Bearer access tokens y almacenamiento protegido con Android Keystore para refresh credentials; no reutiliza almacenamiento de cookies como mecanismo de autenticación una vez completado el cutover.
- Mantén login estándar y NFC, cuentas inactivas, roles/permisos y ámbito de sucursal protegidos en backend.
- Planifica la transición para versiones Android ya instaladas. No elimines JSESSIONID del backend hasta que la adopción y rollback estén definidos.
- No inventes endpoints ni DTOs. Genera y consume el OpenAPI real después de cada cambio del backend.

## Cambios no compatibles
No renombrar ni eliminar campos/endpoints, cambiar status codes, permisos o comportamiento de sesión sin:
- identificar todos los consumidores;
- actualizar clientes en la misma iniciativa;
- documentar la estrategia de transición;
- incluir pruebas de contrato/regresión.

## Contrato OpenAPI
El backend es la fuente de verdad. Su workflow [OpenAPI contract](https://github.com/ZadkielIPN/Incheky/actions/workflows/openapi-contract.yml) genera el documento desde la revisión backend y lo valida antes de publicar el artefacto `incheky-openapi-<commit-sha>`. Descarga el artefacto de una ejecución exitosa para revisar rutas, parámetros, esquemas JSON y respuestas antes de modificar servicios, modelos o interceptores Angular.

La salida actual es un artefacto generado por ejecución, no todavía un archivo estático versionado ni una comparación automática de breaking changes. No inventar endpoints ni mantener una especificación manual divergente. Los cambios incompatibles requieren revisión explícita y pruebas en backend y clientes.

## CI
Los workflows de cada repositorio deben ejecutar sus propias pruebas/builds. Una verificación cruzada de contratos puede añadirse después de establecer una especificación OpenAPI estable y versionada. No bloquear despliegues con verificaciones inexistentes o ficticias.


## Roadmap por fases y flujo de entrega

El roadmap completo está en docs/roadmap/PLAN-MAESTRO-INCH​​EKY.md. Las copias de los tres repositorios deben mantenerse idénticas. Todas las fases están pendientes de auditoría hasta contrastarlas con el código.

Usa los tres prompts reutilizables de .github/prompts/:
- /planificar-fase: Plan mode, inspección y propuesta de una fase; no cambia archivos.
- /implementar-fase: Agent mode, implementa únicamente el plan aprobado.
- /auditar-fase: revisión de solo lectura antes de integrar.

No crear un prompt por fase. El identificador y alcance se toman del roadmap.

### Ramas, CI y despliegue

- Backend y Angular: ramas feature y PR hacia master. Android: rama feature y PR hacia main.
- CI de backend y Angular valida pushes a ramas de trabajo y Pull Requests; esas validaciones no despliegan.
- Azure App Service y Azure Static Web Apps solo reciben despliegues automáticos después de un push a master tras el merge.
- Los cambios solo de documentación, Skills, instrucciones o prompts se excluyen de workflows de despliegue. No se excluyen de la validación de PR.
- No deshabilitar Actions por fase ni ejecutar despliegues desde ramas feature.
- Agrupar cambios de fase en un commit coherente por repositorio, no un commit por archivo.
