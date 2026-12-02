# TalentoStore

Aplicación full stack desarrollada con Node.js, Express, Firebase y React.

## Descripción

TalentoStore permite consultar productos almacenados en Cloud Firestore desde una API REST y mostrarlos en una interfaz web construida con React y Vite.

El proyecto incluye:

- Catálogo de productos.
- Filtro por categoría.
- Consulta de productos por ID.
- Carrito de compras.
- Inspector de peticiones HTTP.
- Inicio de sesión de demostración con JWT.

## Tecnologías

### Backend

- Node.js
- Express
- Firebase SDK
- Cloud Firestore
- Firebase Authentication
- JSON Web Token
- dotenv
- CORS

### Frontend

- React
- Vite
- Tailwind CSS
- Lucide React

## Requisitos

- Node.js 18 o superior.
- npm.
- Un proyecto de Firebase.
- Cloud Firestore habilitado.

## Configuración

### 1. Instalar las dependencias del backend

Desde la carpeta `proyectoTT`:

```bash
npm install
```

Crear un archivo `.env` con las variables de Firebase:

```env
apiKey=TU_API_KEY
authDomain=TU_PROYECTO.firebaseapp.com
storageBucket=TU_PROYECTO.firebasestorage.app
appId=TU_APP_ID
JWT_SECRET_KEY=TU_CLAVE_SECRETA
```

El proyecto usa actualmente `projectId: "back-tt"` y un `messagingSenderId` específico en `src/data/data.js`. Estos valores deben reemplazarse si se utiliza otro proyecto de Firebase.

> No subas el archivo `.env` ni compartas las credenciales.

### 2. Configurar Firestore

Crear una colección llamada `products`.

Cada documento puede tener, como mínimo, los siguientes campos:

```json
{
  "nombre": "Producto de ejemplo",
  "categoria": "electronics",
  "precio": 999,
  "stock": 10,
  "imagen": "https://ejemplo.com/producto.png",
  "descripcion": "Descripción del producto"
}
```

El campo utilizado por la ruta `/api/products/:id` debe ser el ID generado por el documento en Firestore.

También se aceptan algunos nombres alternativos mediante el normalizador del frontend:

- `title` o `nombre`.
- `category` o `categoria`.
- `price` o `precio`.
- `image` o `imagen`.
- `description` o `descripcion`.

### 3. Instalar el frontend

```bash
cd front
npm install
```

Crear `front/.env`:

```env
VITE_API_URL=http://localhost:3000
```

## Ejecución

### Backend

Desde la carpeta `proyectoTT`:

```bash
npm run dev
```

También puede iniciarse sin Nodemon:

```bash
npm start
```

Servidor disponible en:

```text
http://localhost:3000
```

### Frontend

Desde otra terminal:

```bash
cd front
npm run dev
```

Vite normalmente iniciará la aplicación en:

```text
http://localhost:5173
```

## API

### Obtener todos los productos

```http
GET /api/products
```

Respuesta:

```json
{
  "message": "Productos encontrados",
  "data": []
}
```

### Filtrar productos por categoría

```http
GET /api/products?category=electronics
```

La API también acepta el parámetro `categoria`.

### Obtener un producto por ID

```http
GET /api/products/ID_DEL_DOCUMENTO
```

Respuesta:

```json
{
  "message": "Producto encontrado",
  "data": {}
}
```

### Inicio de sesión

```http
POST /auth/login
Content-Type: application/json

{
  "email": "admin@gmail.com",
  "password": "123456"
}
```

Las credenciales están configuradas actualmente en `src/controllers/auth.controllers.js`.

## Códigos HTTP

| Código | Situación |
| --- | --- |
| `200` | Consulta realizada correctamente |
| `400` | Falta un parámetro obligatorio |
| `401` | Credenciales o token ausente |
| `403` | Token JWT inválido |
| `404` | Producto o ruta no encontrada |
| `500` | Error interno del servidor o Firebase |

## Estructura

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

## Organización del backend

- `index.js`: configuración de Express y CORS.
- `src/routes/`: definición de rutas.
- `src/controllers/`: manejo de solicitudes y respuestas.
- `src/services/`: lógica de la aplicación.
- `src/models/`: operaciones con Firebase.
- `src/data/data.js`: inicialización de Firebase.
- `src/middlewares/authentication.js`: validación de tokens JWT.
- `src/utils/token-generator.js`: generación de tokens JWT.

## Organización del frontend

- `src/App.jsx`: estado principal de la aplicación y carrito.
- `src/components/`: componentes visuales.
- `src/config/env.js`: lectura de `VITE_API_URL`.
- `src/services/productsApi.js`: consumo de la API REST.
- `src/utils/categoryVisuals.js`: estilos visuales por categoría.

## Estado actual

El proyecto puede:

- Leer todos los productos.
- Filtrar productos por categoría.
- Buscar un producto por su ID.
- Mostrar los resultados en React.
- Agregar productos al carrito.
- Generar un JWT mediante el login de demostración.

Actualmente no existe una ruta `POST /api/products` en Express. Aunque el modelo incluye una función para crear productos, no está conectada a un controlador ni a una ruta HTTP.

Por esta razón, los productos deben cargarse directamente desde la consola de Firebase o implementando un endpoint de creación.

## Reglas de seguridad

Las reglas de Firestore deben permitir al cliente o al backend realizar las operaciones requeridas.

Para leer productos, las reglas deben permitir `read` sobre la colección `products`. Para crear productos mediante el frontend o una API, también deben permitir `create`.

No utilices reglas abiertas en producción:

```javascript
allow read, write: if true;
```
