# Mi EPS en Línea

Prototipo del portal de afiliados de una EPS hecho en Angular con microfrontends (Native Federation).

## Estructura

| Proyecto | Puerto | Qué es |
|---|---|---|
| `shell` | 4200 | Aplicación anfitriona: inicio, navegación y sesión |
| `mf-citas` | 4201 | Microfrontend de citas |
| `mf-autorizaciones` | 4202 | Microfrontend de autorizaciones |
| `shared` | - | Librería compartida `@mi-eps/shared` (sesión, API simulada, componentes y estilos) |

## Requisitos

- Node.js 22.22.3 o superior
- npm

## Instalación

```bash
npm install
```

## Ejecutar

Todo junto:

```bash
npm start
```

Abrir http://localhost:4200

Cada microfrontend también se puede levantar por separado:

```bash
npm run start:shell
npm run start:citas
npm run start:autorizaciones
```

## Pruebas

```bash
npm test
```

## Build

```bash
npm run build
```

El resultado queda en `dist/`.
