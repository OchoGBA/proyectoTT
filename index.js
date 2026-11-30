import "dotenv/config";
import express from "express";
import cors from "cors";
import rutasProductos from "./src/routes/products.routes.js";
import rutasAuth from "./src/routes/auth.routes.js";


const app = express();

app.use(cors());
app.use(express.json());

app.use ((req, res, next) => {
    console.log(`Datos recibidos: ${req.method}`);
    next();
})

app.use("/api", rutasProductos);
app.use("/api/auth", rutasAuth);

app.use((req, res, next) => {
    res.status(404).json({
        error: "404 ruta no encontrada",
        mensaje: `el recurso ${req.url} no existe`
    })
})

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);
})