# NintenTrack - Reglas Globales del Proyecto (2º DAW)

## 1. Contexto y Stack
- **Aplicación:** Gestor de colección y backlog de videojuegos disponibles en consolas del ecosistema Nintendo (Switch, 3DS, Wii U, Wii, DS, GameCube, GBA, etc.). Incluye tanto exclusivos como juegos third-party lanzados en sistemas Nintendo.
- **Frontend:** ReactJS (Vite), React Router DOM y Bootstrap 5 (sin librerías CSS externas adicionales).
- **Backend / BaaS:** Firebase (Authentication y Cloud Firestore).
- **API Externa:** RAWG Video Games Database API (consultas filtradas al ecosistema Nintendo).

## 2. Arquitectura Modular (`src/`)
- `src/components/`: Componentes reutilizables de interfaz (Navbar, Footer, GameCard, Modals, Toasts).
- `src/pages/`: Vistas principales asociadas a rutas (Home, Explorar, DetalleJuego, Coleccion, Estadisticas, Login, Registro).
- `src/services/`: Lógica de conexión externa (`firebase.js`, `rawgService.js`, `collectionService.js`).
- `src/hooks/`: Custom Hooks para estado y CRUD (`useCollection.js`).
- `src/context/`: Proveedores de contexto global (`AuthContext.jsx`, `ToastContext.jsx`).

## 3. Convenciones de Código y Seguridad
- Nunca incluir claves API ni credenciales de Firebase en el código; usar siempre `import.meta.env.VITE_...` y mantener `.env` en `.gitignore`.
- Separar la lógica de datos de la vista: los componentes visuales no hacen llamadas directas a `fetch` ni a Firestore.
- Todos los documentos en Firestore (`user_games`) deben ir vinculados al `uid` del usuario autenticado y guardar la consola Nintendo seleccionada.

## 4. Flujo Git e Issues
- Desarrollar siempre sobre la rama `dev` y fusionar a `main` mediante Pull Request.
- Usar Conventional Commits referenciando el número de Issue (ej. `feat: configurar estructura base #1`).