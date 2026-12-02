# API Backend - TalentoStore

API REST desarrollada con Node.js, Express y Firebase.

La API permite consultar productos almacenados en Cloud Firestore y autenticar usuarios mediante JWT.

## Tecnologias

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

## Requisitos

- Node.js 18 o posterior.
- npm.
- Un proyecto de Firebase.
- Cloud Firestore habilitado.
- Una aplicacion web registrada en Firebase.

## Instalacion

Desde la raiz de `proyectoTT`:

```bash
npm install
```

## Configuracion

Crear un archivo `.env` en la raiz del proyecto:

```env
apiKey=TU_API_KEY
authDomain=TU_PROYECTO.firebaseapp.com
storageBucket=TU_PROYECTO.firebasestorage.app
appId=TU_APP_ID
JWT_SECRET_KEY=TU_CLAVE_SECRETA
```

El archivo `.env` no debe subirse al repositorio ni compartirse.

En `src/data/data.js` se configura la conexion con Firebase:

```javascript
const firebaseConfig = {
  apiKey: process.env.apiKey,
  authDomain: process.env.authDomain,
  projectId: "back-tt",
  storageBucket: process.env.storageBucket,
  messagingSenderId: "837140963363",
  appId: process.env.appId
};
```

Si utilizas otro proyecto de Firebase, reemplaza `projectId` y `messagingSenderId` por los valores correspondientes.

## Configuracion de Firestore

La API utiliza la coleccion `products`.

Ejemplo de documento:

```json
{
  "nombre": "Producto de ejemplo",
  "category": "bebida",
  "precio": 999,
  "stock": 10,
}
```

La ruta `/api/products/:id` recibe el ID generado por Firestore para cada documento.

## Ejecucion

Modo desarrollo con recarga automatica:

```bash
npm run dev
```

Modo normal:

```bash
npm start
```

El servidor escucha en:

```text
http://localhost:3000
```

## Endpoints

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

### Filtrar productos por categoria

```http
GET /api/products?category=infusiones
```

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

Credenciales configuradas en `src/controllers/auth.controllers.js`.

Respuesta exitosa:

```json
{
  "token": "JWT"
}
```

## Endpoints pendientes de implementar

Las siguientes rutas describen las operaciones de escritura que todavia no estan conectadas al backend:

### Crear un producto

```http
POST /api/products
Content-Type: application/json
```

El modelo contiene `crearProducto(nuevoProducto)`, pero falta agregar el controlador y registrar la ruta en Express.

### Eliminar un producto

```http
DELETE /api/products/:id
```

El modelo contiene `eliminarProducto(idDocumento)`, pero falta agregar el controlador y registrar la ruta en Express.

## Uso del token JWT

Las rutas protegidas pueden requerir el token en el encabezado de autorizacion:

```http
Authorization: Bearer JWT
```

El middleware `authentication.js` verifica el token con `JWT_SECRET_KEY`.

Actualmente el middleware no esta aplicado sobre las rutas de productos.

## Respuestas HTTP

| Codigo | Situacion |
| --- | --- |
| `200` | Operacion realizada correctamente |
| `400` | Falta el ID del producto |
| `401` | Credenciales o token ausente |
| `403` | Token JWT invalido |
| `404` | Producto o ruta no encontrada |
| `500` | Error interno del servidor o Firebase |

## Estructura

```text
proyectoTT/
├── index.js
├── package.json
├── .env
└── src/
    ├── controllers/
    │   ├── auth.controllers.js
    │   └── products.controllers.js
    ├── data/
    │   └── data.js
    ├── middlewares/
    │   └── authentication.js
    ├── models/
    │   ├── auth.models.js
    │   └── products.models.js
    ├── routes/
    │   ├── auth.routes.js
    │   └── products.routes.js
    ├── services/
    │   ├── auth.services.js
    │   └── products.services.js
    └── utils/
        └── token-generator.js
```

## Organizacion del codigo

- `index.js`: configura Express, CORS y las rutas principales.
- `src/routes/`: define las rutas de autenticacion y productos.
- `src/controllers/`: recibe las solicitudes y construye las respuestas.
- `src/services/`: contiene la logica de negocio.
- `src/models/`: ejecuta las operaciones sobre Firebase.
- `src/data/data.js`: inicializa Firebase, Firestore y Authentication.
- `src/middlewares/authentication.js`: valida tokens JWT.
- `src/utils/token-generator.js`: genera tokens JWT.

## Operaciones de escritura

El modelo `src/models/products.models.js` contiene funciones para crear, actualizar y eliminar productos:

- `crearProducto(nuevoProducto)`.
- `eliminarProducto(idDocumento)`.
- `updateDoc()` esta importado en el modelo, pero no existe una funcion de actualizacion exportada.

Sin embargo, ninguna operacion de escritura esta conectada actualmente a una ruta HTTP.

Las rutas disponibles solo permiten consultar productos. Para implementar estas operaciones faltaria agregar:

```http
POST /api/products
DELETE /api/products/:id
```

Y un controlador en `src/controllers/products.controllers.js` que invoque las funciones correspondientes del modelo.

Por el momento, los productos deben agregarse o eliminarse directamente desde la consola de Firebase.

La eliminacion puede implementarse con la funcion existente `eliminarProducto(idDocumento)`. Esta funcion utiliza el ID del documento de Firestore y elimina el documento de la coleccion `products`.

## Seguridad de Firestore

Las reglas deben permitir lectura:

```javascript
allow read: if true;
```

Si se implementa la carga mediante el backend, tambien se necesita permiso de escritura:

```javascript
allow create: if true;
```

No se recomienda utilizar reglas abiertas en produccion. Deben configurarse permisos de autenticacion y escritura segun los usuarios autorizados.
