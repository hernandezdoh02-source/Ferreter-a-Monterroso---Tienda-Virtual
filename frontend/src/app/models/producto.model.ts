export interface Producto {
  id_producto?: number;
  codigo_sku: string;
  nombre: string;
  descripcion?: string;
  id_categoria: number;
  id_proveedor?: number;
  precio_compra?: number;
  precio_venta: number;
  precio_mayoreo?: number;
  unidad_medida?: string;
  marca?: string;
  imagen?: string;
  estado?: 'DISPONIBLE' | 'AGOTADO' | 'INACTIVO';
  fecha_registro?: string;

  // Campos que vienen del JOIN en el backend (solo lectura)
  categoria_nombre?: string;
  proveedor_nombre?: string;
}
