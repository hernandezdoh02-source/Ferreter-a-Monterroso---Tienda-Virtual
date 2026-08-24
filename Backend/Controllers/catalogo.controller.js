import { pool } from "../db.js";

// GET /categorias/getall
export const getCategorias = async (req, res) => {
    try {
        const [rows] = await pool.query(
            "SELECT id_categoria, nombre FROM categorias WHERE estado = 'ACTIVA' ORDER BY nombre ASC;"
        );
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET /proveedores/getall
export const getProveedores = async (req, res) => {
    try {
        const [rows] = await pool.query(
            "SELECT id_proveedor, nombre_empresa FROM proveedores WHERE estado = 'ACTIVO' ORDER BY nombre_empresa ASC;"
        );
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET /sucursales/getall
export const getSucursales = async (req, res) => {
    try {
        const [rows] = await pool.query(
            "SELECT id_sucursal, nombre FROM sucursales WHERE estado = 'ACTIVA' ORDER BY nombre ASC;"
        );
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
