# Frontend - Bus Reservas (Angular + Ionic)

App móvil/responsive para reservar pasajes de bus: buscar rutas, elegir asiento en un mapa interactivo, registrar pasajeros y pagar.

## Stack

- **Angular 18** (standalone components, señales/`signal`)
- **Ionic 8** (`@ionic/angular/standalone`)
- **Capacitor 6** (para compilar a Android/iOS)
- Paleta de marca: degradado rojo → naranja (`#e60000` → `#ff7e00`), 100% responsive (mobile, tablet, desktop).

## Instalación

```bash
cd frontend
npm install
```

## Configuración

Edita `src/environments/environment.ts` con la URL de tu backend:

```ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api',
};
```

## Ejecutar en el navegador

```bash
npm start
```

Abre `http://localhost:8100`.

## Compilar para móvil (Capacitor)

```bash
npm run build
npx cap add android   # o: npx cap add ios
npx cap sync
npx cap open android  # o: npx cap open ios
```

## Estructura de páginas

| Ruta                     | Página        | Descripción                                  |
|---------------------------|---------------|-----------------------------------------------|
| `/bienvenida`              | Bienvenida    | Splash / landing                              |
| `/login`                   | Login         | Inicio de sesión                              |
| `/register`                | Registro      | Creación de cuenta                            |
| `/menu`                     | Menú          | Home + historial de reservas                  |
| `/buscar`                   | Buscar        | Origen, destino, fecha                        |
| `/buses`                    | Buses         | Resultados de búsqueda                        |
| `/asientos/:busId`         | Asientos      | Mapa interactivo de asientos                  |
| `/pasajeros`               | Pasajeros     | Datos de cada pasajero                        |
| `/pago`                     | Pago          | Tarjeta, Yape, Plin o efectivo                |
| `/confirmacion/:reservaId` | Confirmación  | Resumen final de la reserva                   |

## Diseño

Todas las páginas comparten los estilos definidos en `src/theme/_shared.scss` (basados en el diseño original que se proporcionó para la pantalla de registro) y las variables de marca en `src/theme/variables.scss`. Todo el layout usa `@media` queries para adaptarse a móvil, tablet y escritorio.
