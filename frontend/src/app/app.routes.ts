import { Routes } from '@angular/router';
import { ProductoListComponent } from './producto-list/producto-list.component';
import { InventarioListComponent } from './inventario-list/inventario-list.component';

export const routes: Routes = [
  { path: '', redirectTo: 'productos', pathMatch: 'full' },
  { path: 'productos', component: ProductoListComponent },
  { path: 'inventario', component: InventarioListComponent },
  { path: '**', redirectTo: 'productos' }
];