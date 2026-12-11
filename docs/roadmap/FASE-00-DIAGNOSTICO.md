# Fase 00 — Diagnóstico del sistema y cierre de requisitos

## Identificación

- Rama de trabajo: `fase-00-diagnostico`
- Commit Angular auditable: `72aada6ec24cd2b14a48f98c995807f2ba2441c7`
- Estado: diagnóstico y backlog; no inicia implementación funcional.
- Fuente rectora: `docs/roadmap/PLAN-MAESTRO-INCHEKY.md`.
- Coordinación: `CROSS_CLIENT_COORDINATION.md`.

## Objetivo y brecha

Esta fase convierte el roadmap en una línea base verificable. La brecha principal no es la ausencia demostrada de una función concreta, sino que el estado de backend, Angular, Android, MySQL y Azure todavía no está consolidado en una matriz de requisitos con evidencia de archivo, contrato y pruebas.

El diagnóstico no pretende cerrar diseño funcional ni ejecutar migraciones. Su resultado es una matriz, un backlog priorizado y una puerta de salida para decidir si comienza la Fase 01.

## Hechos comprobados

### Angular

- El proyecto usa Angular 22.2 standalone, Bootstrap 5, Bootstrap Icons, RxJS, Signals, `inject()` y el test builder de Angular CLI. Evidencia: `package.json`, `angular.json`.
- Las rutas públicas son `login` y `registro`; las rutas operativas están dentro de `LayoutComponent` y usan `authGuard` y `roleGuard`. Evidencia: `src/app/app.routes.ts`, `src/app/core/guards/auth.guard.ts`, `src/app/core/guards/role.guard.ts`.
- Roles existentes en frontend: `CLIENTE`, `CAJERO` y `ADMINISTRADOR`. Evidencia: `src/app/core/models/api.models.ts`.
- La sesión actual usa `incheky-session` en `localStorage`, incluyendo login estándar, NFC, registro, perfil y logout. Evidencia: `src/app/core/services/auth.service.ts`.
- Todas las solicitudes HTTP usan el interceptor funcional que aplica `withCredentials: true`; ante 401 redirige a `/login`. Evidencia: `src/app/core/interceptors/api.interceptor.ts`.
- Hay servicios y pantallas para productos, proveedores, clientes, cajeros, administradores, promociones, ventas, abastecimientos y reportes contables. Evidencia: `src/app/features/`, `src/app/shared/components/`.
- Hay descarga PDF de tickets, impresión mediante documento generado y envío por correo. Evidencia: `src/app/core/services/ticket.service.ts`.
- Existe catálogo interno por `productos/catalogo` usado por operaciones. Evidencia: `src/app/features/operaciones/operation.service.ts`.
- Desarrollo usa `http://localhost:8080/api`; producción usa el App Service configurado en Azure. Evidencia: `src/environments/environment.ts`, `src/environments/environment.prod.ts`.
- CI Angular ejecuta `npm ci`, pruebas y build para push fuera de master y PR hacia master. Evidencia: `.github/workflows/ci.yml`.
- El despliegue a Azure Static Web Apps ocurre únicamente por push a master y excluye cambios documentales/workflows. Evidencia: `.github/workflows/azure-static-web-apps-gentle-meadow-09d0cae1e.yml`.
- Se ejecutó y pasó el suite de Angular: 8 archivos, 25 pruebas.
- Se ejecutó y pasó el build de producción Angular.

### Backend

Los siguientes resultados proceden del commit master remoto de `ZadkielIPN/Incheky` auditado durante esta fase.

- El backend es un monolito Spring Boot 4.1.1 con Java 25, JPA, Validation, Actuator, Springdoc y MySQL. Evidencia remota: `pom.xml`.
- La configuración usa variables `DB_HOST`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `UPLOAD_DIR`, `CORS_ALLOWED_ORIGINS`, cookie SameSite/Secure y puerto. Evidencia remota: `src/main/resources/application.yaml`.
- JPA usa `ddl-auto=update` y no se encontró como parte de esta auditoría una migración versionada reversible.
- `AuthController` implementa login estándar, login NFC, registro, `/me`, actualización de perfil y logout con `HttpSession`. Evidencia remota: `src/main/java/org/handel/incheki/controller/AuthController.java`.
- El OpenAPI publicado por Springdoc describe la sesión mediante `SessionCookie`; no se encontró evidencia de un contrato JWT activo.
- Existen entidades JPA para usuario, cliente, cajero, administrador, proveedor, producto, promoción, venta, detalle de venta, abastecimiento, detalle de abastecimiento y gasto.
- Springdoc expone `/v3/api-docs` y `/swagger-ui.html`; el workflow backend exporta un artefacto `incheky-openapi-<commit-sha>`.
- No se encontró por evidencia disponible un modelo o flujo confirmado de sucursal, pedido de comercio electrónico, carrito, Stripe, checkout de comprador o estado operativo de recogida.

### Android

Los siguientes resultados proceden del commit main remoto de `ZadkielIPN/InchekyAndroid` auditado durante esta fase.

- Android sigue Java 17 con Retrofit, OkHttp, Gson y Views. Evidencia remota: `app/build.gradle.kts`.
- Usa URLs diferentes para debug y release y mantiene cookies de sesión mediante `SessionCookieJar` persistido en SharedPreferences. Evidencia remota: `RetrofitClient.java`, `SessionCookieJar.java`.
- Tiene APIs y repositorios para login, registro, perfil, usuario actual y operaciones REST.
- Tiene código de login NFC y modelos con `uidNfc`, pero no se confirmó una auditoría completa de cobertura funcional, instrumentación o CI.

## Matriz de requisitos

| Requisito | Estado | Evidencia y brecha |
|---|---|---|
| Monolito Spring Boot | Implementado | Backend remoto: `pom.xml`, configuración y controladores REST. |
| Angular moderno standalone | Implementado | `package.json`, `app.config.ts`, `app.routes.ts`, `*.component.ts`. |
| Android Java/Retrofit/OkHttp | Implementado | Android remoto: Gradle, `RetrofitClient.java`, `AuthApi.java`. |
| HttpSession/JSESSIONID | Implementado | Backend `AuthController`; Angular interceptor y Android `CookieJar`. |
| Login estándar y usuario activo | Parcial | Servicios existen en los tres repositorios; falta validar activo, 401/403 y bloqueo de roles por pruebas backend. |
| Login NFC | Parcial | Angular tiene modo NFC; backend tiene `/auth/login/nfc`; Android tiene referencias NFC; falta contrato y pruebas end-to-end completos. |
| Registro de cliente | Implementado parcialmente | Angular, backend y Android contienen alta; falta auditoría de duplicados, enumeración y recuperación. |
| JWT bearer | Faltante | Es decisión objetivo; OpenAPI actual sigue describiendo sesión `SessionCookie`. |
| Usuarios, clientes y personal | Implementado parcialmente | Entidades, controladores y pantallas existen; falta matriz backend/rol y ámbito de sucursal. |
| Productos, imágenes y catálogo | Implementado parcialmente | Productos e imágenes existen en backend/Angular/Android; falta auditar tipos, tamaños, rutas públicas, permisos y VM. |
| Proveedores | Implementado parcialmente | CRUD Angular y entidad/controlador backend existen; falta reconciliar reglas y pruebas. |
| Promociones | Implementado parcialmente | Entidad/controlador y rutas Angular existen; falta validar vigencia, aplicabilidad y transacciones. |
| Inventario y abastecimiento | Parcial | Formularios, entidades y eliminación con restauración existen; falta auditar transacciones, restricciones y concurrencia. |
| Ventas y tickets | Implementado parcialmente | Venta, detalle, PDF y impresión existen; falta reconciliar reglas backend, stock negativo y estados. |
| Reportes contables | Parcial | Servicio/vista Angular y reportes backend existen; falta reconciliación con datos transaccionales y pruebas. |
| Migraciones versionadas | Faltante como proceso verificable | Backend usa `ddl-auto=update`; no se encontró auditoría de migraciones reversibles. |
| Una sucursal preparada para varias | Pendiente de auditoría | No se encontró evidencia suficiente de entidad/configuración de sucursal. |
| Cuenta obligatoria para compradores | Parcial | Existe registro/login de cliente, pero no se verificó vínculo obligatorio a pedido/historial. |
| Carrito y pedidos | Faltante | No se encontró modelo/flujo comprobado en los tres repositorios. |
| Stripe Checkout | Faltante | No se encontró evidencia comprobada de checkout, webhooks o estados de pago. |
| Recogida en sucursal | Faltante | No se encontró máquina de estados ni acciones operativas confirmadas. |
| Flexible Server operativo | No comprobado | Configuración remota usa MySQL con variables; la infraestructura Azure no fue inspeccionada directamente. |
| Respaldo/restauración | No comprobado | No se encontró evidencia reproducible de backup separado de DB/imágenes ni restauración. |
| OpenAPI vigente | Implementado parcialmente | Workflow y Springdoc existen; falta descargar el último artefacto y hacer comparación contra consumidores. |
| Entregas a domicilio | No aplica | Exclusión aprobada. |
| Compra como invitado | No aplica | Exclusión aprobada. |
| Microservicios | No aplica | Exclusión aprobada. |
| Azure Blob Storage | No aplica | Exclusión aprobada. |
| Captura directa de tarjeta | No aplica | Exclusión aprobada. |

## Alcance cerrado

Incluido:

- Backend: stack, seguridad actual, controladores, DTO, servicios, repositorios, entidades, relaciones, configuración, migraciones, uploads y OpenAPI.
- Angular: rutas, guards, interceptor, servicios, modelos, vistas, tests, CI y despliegue.
- Android: stack Java, Retrofit/OkHttp, sesión, NFC, navegación, modelos y tests.
- Operación: MySQL, Azure, VM, imágenes, respaldos y despliegue.
- Backlog: brechas, dependencias, archivos probables, riesgos y criterios de salida.

Excluido:

- Implementación de JWT.
- Cambios de API o contratos.
- Migraciones MySQL.
- Cambios en Azure, secretos o producción.
- Stripe, pedidos, carrito y recogida.
- Microservicios, domicilio, invitado, Blob Storage y pago directo.

## Repositorios y secuencia

1. **Backend `ZadkielIPN/Incheky`**: fuente de verdad para modelos, reglas, permisos, sesiones y OpenAPI.
2. **Angular `ZadkielIPN/InchekyAngular`**: consumidor; adaptar solo después de un contrato backend publicado.
3. **Android `ZadkielIPN/InchekyAndroid`**: consumidor Retrofit/OkHttp; adaptar junto con compatibilidad de clientes instalados.

Para cualquier cambio futuro de API: backend → pruebas y OpenAPI → Angular y Android en lotes coordinados. No retirar JSESSIONID hasta aprobar criterio de adopción y rollback.

## Riesgos priorizados

| Prioridad | Riesgo | Evidencia | Acción requerida |
|---|---|---|---|
| Alta | JWT aprobado no coincide con baseline actual | Backend/Angular/Android usan sesión o cookies | Mantener sesión hasta migración coordinada; no enviar Bearer especulativo |
| Alta | Evolución de esquema sin migraciones verificables | Backend usa `ddl-auto=update` | Diseñar migraciones reversibles antes de fases de datos |
| Alta | Integridad de inventario/ventas no comprobada | Entidades y operaciones existen, faltan pruebas de concurrencia | Auditar transacciones y stock negativo |
| Alta | Infraestructura y respaldos no verificados | Solo existe configuración de DB/App Service | Obtener evidencia controlada de Azure, Flexible Server, VM y restauración |
| Media | Roles pueden reflejarse en localStorage pero no autorizar | Angular persiste usuario/sesión y verifica roles localmente | Backend sigue siendo autoridad; añadir pruebas 401/403 |
| Media | Cobertura funcional limitada | Angular tiene 25 pruebas; Android no confirmó suite completa | Completar cobertura por flujo crítico |
| Media | Contrato OpenAPI no comparado automáticamente | Existe workflow, pero no breaking-diff consumido | Descargar artefacto y comparar con clientes |
| Media | Imágenes y almacenamiento no verificados | Backend tiene `UPLOAD_DIR`; no se confirmó persistencia/proxy | Revisar VM, permisos y rutas públicas |

## Pruebas ejecutadas

Comandos ejecutados desde Angular:

- `npm run test -- --watch=false`: 8 archivos y 25 pruebas aprobadas.
- `npm run build`: build de producción aprobado.

No se ejecutaron:

- Pruebas backend locales ni build Maven.
- Pruebas Android locales ni Gradle.
- OpenAPI exportado desde una ejecución local.
- Integración con MySQL, Azure, App Services, VM o producción.
- Prueba de restauración de base de datos o imágenes.

La ejecución local fue deliberadamente aislada de servicios reales y datos productivos.

## Backlog recomendado

1. Congelar commits exactos de backend, Angular y Android.
2. Descargar el último artefacto OpenAPI válido de backend.
3. Comparar rutas, DTO, métodos, parámetros y 401/403 con Angular.
4. Comparar el mismo contrato con Retrofit/OkHttp de Android.
5. Construir inventario backend de controladores, servicios, entidades y reglas.
6. Construir matriz MySQL sin datos personales.
7. Separar riesgos de seguridad, datos, infraestructura y compatibilidad.
8. Verificar si existe `SecurityFilterChain`, sesión, permisos y reglas de usuario activo.
9. Documentar migraciones, índices, restricciones y rollback necesarios.
10. Verificar Azure y respaldos mediante metadata/acceso aprobado, sin imprimir secretos.
11. Priorizar Fase 01 antes de abrir trabajo funcional posterior.
12. Aprobar explícitamente la línea base y cada bloqueador crítico/alto.

## Migraciones y rollback

- No se creó ni aplicó ninguna migración.
- No se modificó configuración de producción.
- No se ejecutó SQL sobre MySQL.
- El único cambio de esquema o migración futuro debe usar una estrategia reversible, copia controlada y restauración probada.
- El rollback de sesión/JWT no se puede diseñar hasta que exista migración JWT real y adopción de clientes.

## Criterios de aceptación

| Criterio | Estado |
|---|---|
| Rama feature usada | Cumplido: `fase-00-diagnostico` |
| Evidencia por archivo/clase/endpoint/table | Parcial: evidencia Angular completa; backend/Android e infra requieren acceso ampliado |
| Matriz de estados del roadmap | Cumplido |
| Repositorios afectados y secuencia | Cumplido |
| Backend antes que cambio de API | Cumplido como regla del diagnóstico |
| Pruebas Angular ejecutadas | Cumplido |
| Build Angular ejecutado | Cumplido |
| Backend/Android/Azure abiertos localmente | No cumplido; se declaró pendiente y no se simuló |
| Riesgos críticos/altos documentados | Cumplido |
| Migraciones y rollback definidos | Cumplido para diagnóstico: ninguno ejecutado; requisitos futuros documentados |
| Puerta de salida aprobada | Pendiente de revisión humana |

## Puerta de salida

La Fase 00 no queda aprobada hasta que la revisión humana confirme:

- el inventario backend y Android contra commits accesibles;
- el artefacto OpenAPI del último backend;
- el esquema MySQL y las migraciones reales;
- el estado operativo de Azure, Flexible Server, VM, proxy y respaldos;
- la priorización de bloqueadores críticos/altos.

Mientras falte esa evidencia, no corresponde iniciar una implementación funcional ni declarar cerrado el diagnóstico.
