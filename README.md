# Preguntas y Respuestas

Cuestionario frontend en **Angular 9**: el usuario responde preguntas de opción múltiple (capitales) y al final ve un resumen de aciertos y fallos. Los datos viven en un servicio en memoria; no hay backend ni API externa.

Proyecto generado con [Angular CLI](https://github.com/angular/angular-cli) **9.1.7**.

---

## Características

- Pantalla de bienvenida (`/dashboard`) para iniciar el cuestionario.
- Flujo pregunta a pregunta (`/pregunta`) con selección, confirmación y avance.
- Feedback visual de opción correcta / incorrecta al confirmar.
- Pantalla de resultados (`/respuesta`) con el detalle de las respuestas del usuario.
- Estado del cuestionario centralizado en `PreguntaService` (índice, opción elegida, respuestas acumuladas).
- UI con **Bootstrap 4** e iconos de **Material Icons** (CDN).

---

## Stack tecnológico

| Tecnología | Versión (aprox.) | Uso |
|---|---|---|
| Angular | ~9.1.9 | Framework de la SPA |
| TypeScript | ~3.8.3 | Lenguaje |
| RxJS | ~6.5.4 | Dependencia de Angular |
| Angular Router | ~9.1.9 | Rutas `dashboard` / `pregunta` / `respuesta` |
| Bootstrap | 4.5.0 (CDN) | Layout y componentes visuales |
| Material Icons | CDN | Iconografía |
| Karma + Jasmine | — | Tests unitarios |
| Protractor | — | Tests e2e (legado de Angular 9) |

---

## Requisitos previos

- **Node.js** compatible con Angular 9: idealmente **12.x** o **14.x**.
- **npm** (incluido con Node).

### Compatibilidad con Node moderno (18–24)

Angular 9 y su toolchain (Webpack / webpack-dev-server) **no están pensados para Node 24**.

Comportamiento típico:

| Comando | Node 12/14 | Node 24 |
|---|---|---|
| `ng serve` / `npm start` | OK | Suele fallar (`No such module: http_parser` por `websocket-driver`) |
| `ng build` | OK | Puede funcionar con `NODE_OPTIONS=--openssl-legacy-provider` |

Recomendación: usar una versión de Node soportada (nvm-windows, fnm, etc.) para desarrollo con hot reload. Un build estático + servidor de archivos solo sirve como preview puntual, no como flujo de desarrollo.

---

## Instalación

```bash
cd PreguntasRespuestas
npm install
```

Si aparecen conflictos de peers en árboles muy antiguos:

```bash
npm install --legacy-peer-deps
```

---

## Cómo ejecutar en local

### Servidor de desarrollo (recomendado)

```bash
npm start
# equivalente: ng serve
```

Abre [http://localhost:4200/](http://localhost:4200/). La app se recarga al guardar cambios en el código fuente.

### Build de producción

```bash
npm run build
# o: ng build --prod
```

Los artefactos quedan en:

```text
dist/Preguntas/
```

Sirve esa carpeta con cualquier servidor estático (IIS, Nginx, `npx serve`, etc.).

### Scripts disponibles

| Script | Comando | Descripción |
|---|---|---|
| `start` | `ng serve` | Desarrollo en `localhost:4200` |
| `build` | `ng build` | Build de la app |
| `test` | `ng test` | Tests unitarios con Karma |
| `lint` | `ng lint` | Análisis estático (TSLint) |
| `e2e` | `ng e2e` | Tests end-to-end con Protractor |

---

## Estructura del proyecto

```text
PreguntasRespuestas/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── dashboard/           # Bienvenida e inicio del cuestionario
│   │   │   ├── navbar/              # Barra con el título de la app
│   │   │   ├── pregunta/            # Pregunta actual + opciones
│   │   │   │   └── botonera/        # Confirmar / siguiente
│   │   │   └── respuesta/           # Resumen de resultados
│   │   ├── models/
│   │   │   ├── pregunta.ts          # Modelo Pregunta
│   │   │   └── respuesta.ts         # Modelo Respuesta (texto + esCorrecta)
│   │   ├── services/
│   │   │   └── pregunta.service.ts  # Banco de preguntas y estado del quiz
│   │   ├── app-routing.module.ts    # Rutas
│   │   ├── app.component.*
│   │   └── app.module.ts
│   ├── assets/
│   ├── environments/
│   ├── index.html                   # Bootstrap + Material Icons
│   ├── main.ts
│   ├── polyfills.ts
│   └── styles.css
├── e2e/
├── angular.json
├── package.json
└── README.md
```

---

## Rutas

| Ruta | Componente | Descripción |
|---|---|---|
| `/` | redirect → `/dashboard` | Entrada por defecto |
| `/dashboard` | `DashboardComponent` | Pantalla de bienvenida |
| `/pregunta` | `PreguntaComponent` | Cuestionario en curso |
| `/respuesta` | `RespuestaComponent` | Resultados finales |
| `**` | `DashboardComponent` | Fallback |

---

## Flujo de la aplicación

1. En **`DashboardComponent`** el usuario pulsa comenzar y navega a `/pregunta`.
2. **`PreguntaService`** expone el banco de preguntas y guarda el índice actual, la opción elegida y el historial (`respuestasUsuario`).
3. **`PreguntaComponent`** muestra la pregunta actual; al elegir una opción habilita la botonera.
4. **`BotoneraComponent`** confirma la respuesta, muestra feedback y avanza a la siguiente pregunta (o a `/respuesta` al terminar).
5. **`RespuestaComponent`** lista cada pregunta con la elección del usuario y permite volver al inicio (limpia el estado).

```text
[Dashboard] --> [Pregunta + Botonera] --estado--> [PreguntaService]
                         |
                         +--> [Respuesta] (al completar)
```

---

## Componentes y responsabilidades

| Componente / servicio | Archivo | Rol |
|---|---|---|
| `NavbarComponent` | `navbar/` | Título “PREGUNTAS Y RESPUESTAS” |
| `DashboardComponent` | `dashboard/` | Inicio del cuestionario |
| `PreguntaComponent` | `pregunta/` | Render de pregunta y opciones |
| `BotoneraComponent` | `pregunta/botonera/` | Confirmar y pasar a la siguiente |
| `RespuestaComponent` | `respuesta/` | Resultados y reinicio |
| `PreguntaService` | `pregunta.service.ts` | Datos y estado compartido |

---

## UI y estilos

- Bootstrap **4.5** vía CDN en `index.html`.
- Material Icons vía Google Fonts.
- Estilos propios en los `.css` de cada componente y en `src/styles.css`.

---

## Tests

### Unitarios

```bash
npm test
```

Karma ejecuta los specs (`*.spec.ts`).

### End-to-end

```bash
npm run e2e
```

Usa Protractor (legado). En entornos modernos puede requerir configuración adicional de WebDriver/Chrome.

---

## Scaffolding (Angular CLI)

```bash
ng generate component nombre-del-componente
ng generate service nombre-del-servicio
# También: directive | pipe | class | guard | interface | enum | module
```

Más ayuda: `ng help` o la [documentación del Angular CLI](https://angular.io/cli).

---

## Solución de problemas

| Síntoma | Causa probable | Qué hacer |
|---|---|---|
| `No such module: http_parser` al hacer `ng serve` | Node demasiado nuevo (p. ej. 24) | Usar Node 12/14 |
| Error OpenSSL / `digital envelope routines` en build | OpenSSL 3 + Webpack antiguo | Node más antiguo, o `NODE_OPTIONS=--openssl-legacy-provider` solo para build |
| `"wmic.exe" no se reconoce` | Windows reciente sin WMIC | Suele ser ruido del CLI viejo; no bloquea el build si el resto funciona |
| Puerto 4200 en uso | Otra app Angular en el mismo puerto | `ng serve --port 4202` (u otro libre) |

---

## Despliegue en Netlify (Import from GitHub)

El repo incluye `netlify.toml` y `.npmrc` listos para continuous deploy (mismo patrón que Koala / BMICalculator):

- Build: `npm run build`
- Publish: `dist/Preguntas`
- Node 18 + `NODE_OPTIONS=--openssl-legacy-provider`
- SPA rewrite `/* → /index.html` (200)

Cuando quieras publicarlo:

1. Abre [Add new project](https://app.netlify.com/start) → **Import a Git repository** → **GitHub**.
2. Elige `alexskydev/PreguntasRespuestas` (concede acceso a la App de Netlify si no aparece).
3. Confirma que los build settings coinciden con `netlify.toml` y lanza el deploy.
4. Omite “Quick setup” / AI agent salvo que lo quieras.

Un push a la rama de producción vuelve a construir automáticamente. **Subir el código a GitHub no despliega solo**; el enlace a Netlify lo haces tú en el dashboard.

---

## Licencia / uso

Proyecto privado de aprendizaje / demostración (`"private": true` en `package.json`).
