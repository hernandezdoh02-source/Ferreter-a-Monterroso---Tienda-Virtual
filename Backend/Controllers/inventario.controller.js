import { pool } from "../db.js";

// GET /inventario/getall
export const getInventarios = async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT i.*, 
                   p.nombre AS producto_nombre, 
                   p.codigo_sku,
                   s.nombre AS sucursal_nombre
            FROM inventario i
            INNER JOIN productos p ON i.id_producto = p.id_producto
            INNER JOIN sucursales s ON i.id_sucursal = s.id_sucursal
            ORDER BY i.id_inventario ASC;
        `);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET /inventario/:id
export const getInventario = async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const [rows] = await pool.query(`
            SELECT i.*, 
                   p.nombre AS producto_nombre, 
                   p.codigo_sku,
                   s.nombre AS sucursal_nombre
            FROM inventario i
            INNER JOIN productos p ON i.id_producto = p.id_producto
            INNER JOIN sucursales s ON i.id_sucursal = s.id_sucursal
            WHERE i.id_inventario = ?;
        `, [id]);

        if (rows.length === 0) {
            return res.status(404).json({ message: "Registro de inventario no encontrado" });
        }
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET /inventario/producto/:id_producto
// Útil para ver el stock de un producto en todas las sucursales
export const getInventarioPorProducto = async (req, res) => {
    try {
        const id_producto = parseInt(req.params.id_producto);
        const [rows] = await pool.query(`
            SELECT i.*, s.nombre AS sucursal_nombre
            FROM inventario i
            INNER JOIN sucursales s ON i.id_sucursal = s.id_sucursal
            WHERE i.id_producto = ?;
        `, [id_producto]);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// POST /inventario/crear
export const crearInventario = async (req, res) => {
    try {
        const {
            id_producto,
            id_sucursal,
            cantidad,
            stock_minimo,
            stock_maximo
        } = req.body;

        const [result] = await pool.query(
            `INSERT INTO inventario
                (id_producto, id_sucursal, cantidad, stock_minimo, stock_maximo)
             VALUES (?, ?, ?, ?, ?);`,
            [
                id_producto,
                id_sucursal,
                cantidad || 0,
                stock_minimo ?? 5,
                stock_maximo ?? 100
            ]
        );

        const [rows] = await pool.query(
            "SELECT * FROM inventario WHERE id_inventario = ?;",
            [result.insertId]
        );

        res.status(201).json(rows[0]);
    } catch (error) {
        // ER_DUP_ENTRY si ya existe ese producto en esa sucursal (UNIQUE producto+sucursal)
        res.status(500).json({ error: error.message });
    }
};

// PUT /inventario/editar/:id
export const editarInventario = async (req, res) => {
    try {
        const { id } = req.params;
        const {
            id_producto,
            id_sucursal,
            cantidad,
            stock_minimo,
            stock_maximo
        } = req.body;

        const [result] = await pool.query(
            `UPDATE inventario SET
                id_producto = ?, id_sucursal = ?, cantidad = ?,
                stock_minimo = ?, stock_maximo = ?
             WHERE id_inventario = ?;`,
            [id_producto, id_sucursal, cantidad, stock_minimo, stock_maximo, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Registro de inventario no encontrado" });
        }

        const [rows] = await pool.query("SELECT * FROM inventario WHERE id_inventario = ?;", [id]);
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// DELETE /inventario/eliminar/:id
export const eliminarInventario = async (req, res) => {
    try {
        const { id } = req.params;
        const [result] = await pool.query("DELETE FROM inventario WHERE id_inventario = ?;", [id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Registro de inventario no encontrado" });
        }
        res.json({ message: "Registro de inventario eliminado correctamente" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
