import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Inventario } from '../models/inventario.model';

@Injectable({
  providedIn: 'root'
})
export class InventarioService {
  private apiUrl = 'http://localhost:3000/api/inventario';

  constructor(private http: HttpClient) {}

  getInventarios(): Observable<Inventario[]> {
    return this.http.get<Inventario[]>(`${this.apiUrl}/getall`);
  }

  getInventario(id: number): Observable<Inventario> {
    return this.http.get<Inventario>(`${this.apiUrl}/${id}`);
  }

  getInventarioPorProducto(idProducto: number): Observable<Inventario[]> {
    return this.http.get<Inventario[]>(`${this.apiUrl}/producto/${idProducto}`);
  }

  crearInventario(inventario: Inventario): Observable<Inventario> {
    return this.http.post<Inventario>(`${this.apiUrl}/crear`, inventario);
  }

  editarInventario(id: number, inventario: Inventario): Observable<Inventario> {
    return this.http.put<Inventario>(`${this.apiUrl}/editar/${id}`, inventario);
  }

  eliminarInventario(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/eliminar/${id}`);
  }
}
