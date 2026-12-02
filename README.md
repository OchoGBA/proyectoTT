# Proyecto TT

Aplicacion de comercio electronico completa formada por:

- **Backend:** Node.js, Express y Firebase Cloud Firestore.
- **Frontend:** React, Vite y Tailwind CSS.
- **Estudiante/usuario demo:** TalentoStore.

El frontend consume la API REST para listar productos, filtrarlos por categoria y consultar un producto por el ID de su documento en Firestore.

## Caracteristicas

- Consulta de todos los productos desde Firestore.
- Filtro por categoria con query parameter.
- Consulta de un producto por ID con path parameter.
- Interfaz adaptable con carrito de compras.
- Inspector HTTP para visualizar URL, estado, tiempo y respuesta JSON.
- Ruta de inicio de sesion de demostracion.

## Tecnologias

### Backend

- Node.js
- Express
- Firebase SDK
- Cloud Firestore
- Firebase Authentication
- JSON Web Token
- dotenv
- CORS
- body-parser
- Nodemon

### Frontend

- React 18
- Vite 5
- Tailwind CSS
- Lucide React

## Requisitos

- Node.js 18 o superior.
- npm.
- Un proyecto de Firebase con Firestore habilitado.
- Una aplicacion web registrada en Firebase.

## Configuracion

### 1. Instalar el backend

Desde la raiz de `proyectoTT`:

```bash
npm install
```

Crea o actualiza el archivo `.env` con las variables necesarias:

```env
apiKey=TU_API_KEY
authDomain=TU_PROYECTO.firebaseapp.com
storageBucket=TU_PROYECTO.firebasestorage.app
appId=TU_APP_ID
JWT_SECRET_KEY=UNA_CLAVE_SECRETA
```

La conexion utiliza actualmente el `projectId` `back-tt` y el `messagingSenderId` configurado en `src/data/data.js`. Si usas otro proyecto, modifica tambien esos datos.

El archivo `.env` no debe subirse al repositorio ni compartirse.

### 2. Configurar Firestore

La API consulta la coleccion `products`. Cada documento puede contener campos compatibles con el frontend:

```json
{
  "nombre": "Producto de ejemplo",
  "categoria": "electronics",
  "precio": 999,
  "stock": 10,
  "imagen": "https://ejemplo.com/producto.png",
  "descripcion": "Descripcion del producto"
}
```

El ID usado por la ruta `/:id` debe ser el ID del documento en Firestore. El backend tambien admite las propiedades `title`, `category`, `price`, `image`, `description` y `rating.count` mediante su normalizador del frontend.

Configura las reglas de seguridad de Firestore segun tus necesidades.

### 3. Instalar el frontend

Desde la raiz de `proyectoTT`:

```bash
cd front
npm install
```

Crea `front/.env` con la URL del backend:

```env
VITE_API_URL=http://localhost:3000
```

Vite expone al navegador cualquier variable que comienza con `VITE_`.

## Ejecucion

### Iniciar el backend

Desde la raiz de `proyectoTT`:

```bash
npm run dev
```

Sin reinicio automatico:

```bash
npm start
```

El backend queda disponible en `http://localhost:3000`.

### Iniciar el frontend

En otra terminal:

```bash
cd front
npm run dev
```

Vite mostrara la URL local del frontend, normalmente `http://localhost:5173`.

### Compilar el frontend

```bash
cd front
npm run build
```

## API REST

Todas las rutas de productos se sirven bajo el prefijo `/api`.

### Obtener todos los productos

```http
GET /api/products
```

Respuesta exitosa:

```json
{
  "message": "Productos encontrados",
  "data": []
}
```

### Filtrar por categoria

```http
GET /api/products?category=electronics
```

El filtro acepta tanto `category` como `categoria`, pero el frontend utiliza `category`. La comparacion no distingue mayusculas/minusculas y elimina espacios alrededor del valor.

### Obtener un producto por ID

```http
GET /api/products/ID_DEL_DOCUMENTO
```

Respuesta exitosa:

```json
{
  "message": "Producto encontrado",
  "data": {}
}
```

### Iniciar sesion

```http
POST /auth/login
Content-Type: application/json

{
  "email": "admin@gmail.com",
  "password": "123456"
}
```

Credenciales configuradas actualmente en `src/controllers/auth.controllers.js`. Una autenticacion valida devuelve un token JWT.

El middleware `src/middlewares/authentication.js` puede verificar tokens enviados como `Authorization: Bearer TOKEN`, pero actualmente no protege las rutas de productos.

## Codigos de respuesta

| Codigo | Situacion |
| --- | --- |
| `200` | Consulta realizada correctamente |
| `400` | Falta un parametro obligatorio |
| `401` | Credenciales o token ausente |
| `403` | Token JWT invalido |
| `404` | Producto, categoria o ruta no encontrada |
| `500` | Error interno o de Firebase |

## Estructura del proyecto

```text
proyectoTT/
├── index.js
├── package.json
├── .env
├── front/
│   ├── src/
│   │   ├── components/
│   │   ├── config/
│   │   ├── services/
│   │   └── utils/
│   ├── .env
│   └── package.json
├── postman/
└── src/
    ├── controllers/
    ├── data/
    ├── middlewares/
    ├── models/
    ├── routes/
    ├── services/
    └── utils/
```

## Organizacion del backend

- `index.js`: configura Express, CORS y el puerto.
- `src/routes/`: declara las rutas HTTP.
- `src/controllers/`: procesa solicitudes y respuestas.
- `src/services/`: contiene la logica de aplicacion.
- `src/models/`: realiza operaciones sobre Firebase.
- `src/data/data.js`: inicializa Firebase, Firestore y Authentication.
- `src/middlewares/authentication.js`: verifica tokens JWT.
- `src/utils/token-generator.js`: genera tokens JWT.

## Organizacion del frontend

- `src/App.jsx`: estado principal, carrito y contenido de la interfaz.
- `src/components/`: componentes visuales de productos, filtros y navegacion.
- `src/config/env.js`: lectura y normalizacion de `VITE_API_URL`.
- `src/services/productsApi.js`: peticiones HTTP y normalizacion de respuestas.
- `src/utils/categoryVisuals.js`: estilos visuales asociados a categorias.

## Pruebas con Postman

En `postman/collections/backend/` se incluyen solicitudes de ejemplo para login, registro y productos.

Actualmente, el backend expone por HTTP solamente las rutas de lectura de productos y `POST /auth/login`. Las funciones CRUD existentes en el modelo no estan conectadas a rutas HTTP.

## Solucion de problemas

- **El frontend no puede conectarse:** verifica que el backend este ejecutandose en el puerto 3000 y que `front/.env` contenga la URL correcta.
- **Error de CORS:** el backend habilita CORS con origen `*`.
- **No aparecen productos:** revisa que existan documentos en la coleccion `products` y que las reglas de Firestore permitan lectura.
- **Un producto no se encuentra:** usa el ID del documento de Firestore, no solo un campo `id` interno.
- **El login falla:** confirma email y password de la cuenta de demostracion configurada en el controlador.
- **Firebase no se inicializa:** verifica las variables de entorno del backend y el `projectId` configurado.
