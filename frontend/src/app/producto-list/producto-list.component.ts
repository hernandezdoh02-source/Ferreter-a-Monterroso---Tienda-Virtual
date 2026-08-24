import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Producto } from '../models/producto.model';
import { ProductoService } from '../services/producto.service';
import { CatalogoService } from '../services/catalogo.service';
import { Categoria } from '../models/categoria.model';
import { Proveedor } from '../models/proveedor.model';

@Component({
  selector: 'app-producto-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './producto-list.component.html'
})
export class ProductoListComponent implements OnInit {
  productos: Producto[] = [];
  categorias: Categoria[] = [];
  proveedores: Proveedor[] = [];
  productoActual: Producto = this.productoVacio();
  editando = false;

  constructor(
    private productoService: ProductoService,
    private catalogoService: CatalogoService
  ) {}

  ngOnInit(): void {
    this.cargarProductos();
    this.cargarCatalogos();
  }

  cargarCatalogos(): void {
    this.catalogoService.getCategorias().subscribe({
      next: (data) => (this.categorias = data),
      error: (err) => console.error('Error al cargar categorías', err)
    });

    this.catalogoService.getProveedores().subscribe({
      next: (data) => (this.proveedores = data),
      error: (err) => console.error('Error al cargar proveedores', err)
    });
  }

  cargarProductos(): void {
    this.productoService.getProductos().subscribe({
      next: (data) => (this.productos = data),
      error: (err) => console.error('Error al cargar productos', err)
    });
  }

  guardar(): void {
    if (this.editando && this.productoActual.id_producto) {
      this.productoService
        .editarProducto(this.productoActual.id_producto, this.productoActual)
        .subscribe({
          next: () => {
            this.cargarProductos();
            this.cancelar();
          },
          error: (err) => console.error('Error al editar producto', err)
        });
    } else {
      this.productoService.crearProducto(this.productoActual).subscribe({
        next: () => {
          this.cargarProductos();
          this.cancelar();
        },
        error: (err) => console.error('Error al crear producto', err)
      });
    }
  }

  editar(producto: Producto): void {
    this.productoActual = { ...producto };
    this.editando = true;
  }

  eliminar(id?: number): void {
    if (!id) return;
    if (!confirm('¿Eliminar este producto?')) return;

    this.productoService.eliminarProducto(id).subscribe({
      next: () => this.cargarProductos(),
      error: (err) => console.error('Error al eliminar producto', err)
    });
  }

  cancelar(): void {
    this.productoActual = this.productoVacio();
    this.editando = false;
  }

  private productoVacio(): Producto {
    return {
      codigo_sku: '',
      nombre: '',
      id_categoria: 0,
      precio_venta: 0
    };
  }
}
