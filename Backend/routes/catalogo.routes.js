import { Router } from "express";
import { getCategorias, getProveedores, getSucursales } from "../controllers/catalogo.controller.js";

const router = Router();

router.get("/categorias/getall", getCategorias);
router.get("/proveedores/getall", getProveedores);
router.get("/sucursales/getall", getSucursales);

export default router;
