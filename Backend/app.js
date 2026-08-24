import express from "express";
import cors from "cors";
import productoRoutes from "./routes/producto.routes.js";
import inventarioRoutes from "./routes/inventario.routes.js";
import catalogoRoutes from "./routes/catalogo.routes.js";

const app = express();

app.use(cors());              // Permite que Angular (otro puerto) consuma la API
app.use(express.json());      // Parseo de JSON en el body de las peticiones

app.use("/api", productoRoutes);
app.use("/api", inventarioRoutes);
app.use("/api", catalogoRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
