export interface Inventario {
  id_inventario?: number;
  id_producto: number;
  id_sucursal: number;
  cantidad: number;
  stock_minimo?: number;
  stock_maximo?: number;
  ultima_actualizacion?: string;

  // Campos que vienen del JOIN en el backend (solo lectura)
  producto_nombre?: string;
  codigo_sku?: string;
  sucursal_nombre?: string;
}
