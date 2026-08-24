import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Inventario } from '../models/inventario.model';
import { InventarioService } from '../services/inventario.service';
import { ProductoService } from '../services/producto.service';
import { CatalogoService } from '../services/catalogo.service';
import { Producto } from '../models/producto.model';
import { Sucursal } from '../models/sucursal.model';

@Component({
  selector: 'app-inventario-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './inventario-list.component.html'
})
export class InventarioListComponent implements OnInit {
  registros: Inventario[] = [];
  productos: Producto[] = [];
  sucursales: Sucursal[] = [];
  registroActual: Inventario = this.inventarioVacio();
  editando = false;

  constructor(
    private inventarioService: InventarioService,
    private productoService: ProductoService,
    private catalogoService: CatalogoService
  ) {}

  ngOnInit(): void {
    this.cargarInventario();
    this.cargarCatalogos();
  }

  cargarCatalogos(): void {
    this.productoService.getProductos().subscribe({
      next: (data) => (this.productos = data),
      error: (err) => console.error('Error al cargar productos', err)
    });

    this.catalogoService.getSucursales().subscribe({
      next: (data) => (this.sucursales = data),
      error: (err) => console.error('Error al cargar sucursales', err)
    });
  }

  cargarInventario(): void {
    this.inventarioService.getInventarios().subscribe({
      next: (data) => (this.registros = data),
      error: (err) => console.error('Error al cargar inventario', err)
    });
  }

  guardar(): void {
    if (this.editando && this.registroActual.id_inventario) {
      this.inventarioService
        .editarInventario(this.registroActual.id_inventario, this.registroActual)
        .subscribe({
          next: () => {
            this.cargarInventario();
            this.cancelar();
          },
          error: (err) => console.error('Error al editar inventario', err)
        });
    } else {
      this.inventarioService.crearInventario(this.registroActual).subscribe({
        next: () => {
          this.cargarInventario();
          this.cancelar();
        },
        error: (err) => console.error('Error al crear inventario', err)
      });
    }
  }

  editar(registro: Inventario): void {
    this.registroActual = { ...registro };
    this.editando = true;
  }

  eliminar(id?: number): void {
    if (!id) return;
    if (!confirm('¿Eliminar este registro de inventario?')) return;

    this.inventarioService.eliminarInventario(id).subscribe({
      next: () => this.cargarInventario(),
      error: (err) => console.error('Error al eliminar inventario', err)
    });
  }

  cancelar(): void {
    this.registroActual = this.inventarioVacio();
    this.editando = false;
  }

  private inventarioVacio(): Inventario {
    return {
      id_producto: 0,
      id_sucursal: 0,
      cantidad: 0,
      stock_minimo: 5,
      stock_maximo: 100
    };
  }
}
