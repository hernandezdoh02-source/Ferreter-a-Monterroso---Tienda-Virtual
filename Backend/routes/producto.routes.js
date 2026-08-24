import { Router } from "express";
import {
    getProductos,
    getProducto,
    crearProducto,
    editarProducto,
    eliminarProducto
} from "../controllers/producto.controller.js";

const router = Router();

router.get("/productos/getall", getProductos);
router.get("/productos/:id", getProducto);
router.post("/productos/crear", crearProducto);
router.put("/productos/editar/:id", editarProducto);
router.delete("/productos/eliminar/:id", eliminarProducto);

export default router;
