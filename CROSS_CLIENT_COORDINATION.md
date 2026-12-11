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
El comportamiento actual documentado es sesión HTTP con `JSESSIONID`; verificar siempre la implementación vigente. Spring Security está planeado, no debe tratarse como ya implementado. No inferir JWT, OAuth, sesiones stateless ni cambios de CSRF/cookies. Toda migración requiere diseño backend explícito y actualización coordinada de Angular y Android.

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
