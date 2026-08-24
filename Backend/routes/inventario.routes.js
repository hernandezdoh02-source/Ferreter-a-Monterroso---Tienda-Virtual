import { Router } from "express";
import {
    getInventarios,
    getInventario,
    getInventarioPorProducto,
    crearInventario,
    editarInventario,
    eliminarInventario
} from "../controllers/inventario.controller.js";

const router = Router();

router.get("/inventario/getall", getInventarios);
router.get("/inventario/producto/:id_producto", getInventarioPorProducto);
router.get("/inventario/:id", getInventario);
router.post("/inventario/crear", crearInventario);
router.put("/inventario/editar/:id", editarInventario);
router.delete("/inventario/eliminar/:id", eliminarInventario);

export default router;
