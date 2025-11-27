import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Almacen } from '../models/almacen';

@Injectable({
  providedIn: 'root',
})
export class AlmacenService {
url: string = 'http://localhost:9090/api/v1/almacenes';

  constructor(private http: HttpClient) {}

  // Listar almacenes
  getAll(): Observable<Almacen[]> {
    return this.http.get<Almacen[]>(this.url);
  }

  // Buscar almacen por ID
  getById(id: number): Observable<Almacen> {
    return this.http.get<Almacen>(`${this.url}/${id}`);
  }

  // Crear almacen
  create(almacen: Almacen): Observable<Almacen> {
    return this.http.post<Almacen>(this.url, almacen);
  }

  // Actualizar almacen
  update(id: number, almacen: Almacen): Observable<Almacen> {
    return this.http.put<Almacen>(`${this.url}/${id}`, almacen);
  }

  // Eliminar almacen
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}

