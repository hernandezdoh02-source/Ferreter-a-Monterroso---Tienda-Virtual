import { pool } from "../db.js";

// GET /productos/getall
export const getProductos = async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT p.*, 
                   c.nombre AS categoria_nombre, 
                   pr.nombre_empresa AS proveedor_nombre
            FROM productos p
            LEFT JOIN categorias c ON p.id_categoria = c.id_categoria
            LEFT JOIN proveedores pr ON p.id_proveedor = pr.id_proveedor
            ORDER BY p.id_producto ASC;
        `);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET /productos/:id
export const getProducto = async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const [rows] = await pool.query(`
            SELECT p.*, 
                   c.nombre AS categoria_nombre, 
                   pr.nombre_empresa AS proveedor_nombre
            FROM productos p
            LEFT JOIN categorias c ON p.id_categoria = c.id_categoria
            LEFT JOIN proveedores pr ON p.id_proveedor = pr.id_proveedor
            WHERE p.id_producto = ?;
        `, [id]);

        if (rows.length === 0) {
            return res.status(404).json({ message: "Producto no encontrado" });
        }
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// POST /productos/crear
export const crearProducto = async (req, res) => {
    try {
        const {
            codigo_sku,
            nombre,
            descripcion,
            id_categoria,
            id_proveedor,
            precio_compra,
            precio_venta,
            precio_mayoreo,
            unidad_medida,
            marca,
            imagen,
            estado
        } = req.body;

        const [result] = await pool.query(
            `INSERT INTO productos
                (codigo_sku, nombre, descripcion, id_categoria, id_proveedor,
                 precio_compra, precio_venta, precio_mayoreo, unidad_medida,
                 marca, imagen, estado)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);`,
            [
                codigo_sku,
                nombre,
                descripcion || null,
                id_categoria,
                id_proveedor || null,
                precio_compra || 0,
                precio_venta,
                precio_mayoreo || null,
                unidad_medida || "UNIDAD",
                marca || null,
                imagen || null,
                estado || "DISPONIBLE"
            ]
        );

        const [rows] = await pool.query(
            "SELECT * FROM productos WHERE id_producto = ?;",
            [result.insertId]
        );

        res.status(201).json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// PUT /productos/editar/:id
export const editarProducto = async (req, res) => {
    try {
        const { id } = req.params;
        const {
            codigo_sku,
            nombre,
            descripcion,
            id_categoria,
            id_proveedor,
            precio_compra,
            precio_venta,
            precio_mayoreo,
            unidad_medida,
            marca,
            imagen,
            estado
        } = req.body;

        const [result] = await pool.query(
            `UPDATE productos SET
                codigo_sku = ?, nombre = ?, descripcion = ?, id_categoria = ?,
                id_proveedor = ?, precio_compra = ?, precio_venta = ?,
                precio_mayoreo = ?, unidad_medida = ?, marca = ?, imagen = ?, estado = ?
             WHERE id_producto = ?;`,
            [
                codigo_sku, nombre, descripcion || null, id_categoria, id_proveedor || null,
                precio_compra || 0, precio_venta, precio_mayoreo || null,
                unidad_medida || "UNIDAD", marca || null, imagen || null,
                estado || "DISPONIBLE", id
            ]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Producto no encontrado" });
        }

        const [rows] = await pool.query("SELECT * FROM productos WHERE id_producto = ?;", [id]);
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// DELETE /productos/eliminar/:id
export const eliminarProducto = async (req, res) => {
    try {
        const { id } = req.params;
        const [result] = await pool.query("DELETE FROM productos WHERE id_producto = ?;", [id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Producto no encontrado" });
        }
        res.json({ message: "Producto eliminado correctamente" });
    } catch (error) {
        // Si el producto tiene registros de inventario o pedidos asociados,
        // MySQL lanzará un error de llave foránea (ER_ROW_IS_REFERENCED)
        res.status(500).json({ error: error.message });
    }
};
