import express from "express";
import { login } from "../controllers/auth.controllers.js";

const routes = express.Router();

// Endpoint para iniciar sesión (autenticar usuario)
routes.post("/login", login);

export default routes;
