# Proyecto TT: API de productos

Este proyecto es una API pequeña hecha con Node.js y Express. Lee productos de la colección `products` de Cloud Firestore y permite consultarlos todos, filtrarlos por categoría o buscar uno por su ID de documento.

## Antes de empezar

Necesitas Node.js y npm instalados, además de un proyecto de Firebase con Firestore habilitado y una colección llamada `products`.

Cada producto debería tener, al menos, los campos que quieras mostrar. Para filtrar por categoría, usa el campo `category` (por ejemplo, `"electronics"`).

## Configuración

1. Abre una terminal en la carpeta `proyectoTT` e instala las dependencias:

   ```bash
   npm install
   ```

2. Crea un archivo `.env` en esa carpeta con la configuración de tu aplicación web de Firebase:

   ```env
   apiKey=tu-api-key
   authDomain=tu-proyecto.firebaseapp.com
   storageBucket=tu-proyecto.firebasestorage.app
   appId=tu-app-id
   ```

   En `src/data/data.js`, el `projectId` está configurado actualmente como `back-tt` y el `messagingSenderId` está escrito directamente en el código. Si tu proyecto de Firebase tiene otros valores, actualiza esos datos allí.

   El archivo `.env` está excluido de Git. No lo compartas ni subas tus credenciales. La API key de Firebase no sustituye las reglas de seguridad de Firestore: configura las reglas para controlar quién puede leer los datos.

## Iniciar el servidor

Desde la carpeta del proyecto:

```bash
npm run dev
```

Para iniciarlo sin reinicio automático:

```bash
npm start
```

El servidor escucha en `http://localhost:3000`.

## Rutas disponibles

### Obtener todos los productos

```http
GET http://localhost:3000/api/products
```

La respuesta incluye un mensaje y el arreglo `data`.

### Filtrar por categoría

```http
GET http://localhost:3000/api/products?category=electronics
```

El filtro compara el valor de `category` exactamente.

### Obtener un producto por ID

```http
GET http://localhost:3000/api/products/ID_DEL_DOCUMENTO
```

El ID debe ser el ID del documento en Firestore, no necesariamente un campo `id` guardado dentro del producto. La respuesta incluye el producto en `data`.

## Organización del código

- `index.js`: configura Express, CORS y el puerto.
- `src/routes/`: define las rutas de productos.
- `src/controllers/`: procesa las solicitudes y prepara las respuestas.
- `src/services/`: aplica la lógica de consulta y filtrado.
- `src/models/`: consulta la colección de Firestore.
- `src/data/data.js`: inicializa Firebase y exporta la conexión a Firestore.

Por ahora, la API expone rutas de lectura. Aunque el modelo contiene algunas funciones adicionales, no hay rutas HTTP para crear, editar o eliminar productos.
