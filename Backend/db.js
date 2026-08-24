import mysql from "mysql2/promise";


export const pool = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "maradiaga",
    database: "ferreteria_monterroso",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Prueba rápida de conexión (opcional, puedes quitarla en producción)
try {
    const connection = await pool.getConnection();
    console.log("✅ Conexión a MySQL establecida correctamente");
    connection.release();
} catch (error) {
    console.error("❌ Error al conectar con MySQL:", error.message);
}
