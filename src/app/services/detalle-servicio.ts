import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DetalleServicio } from '../models/detalle-servicio';

@Injectable({
  providedIn: 'root',
})
export class DetalleServicioService {
url: string = 'http://localhost:9090/api/v1/detalle-servicios';

  constructor(private http: HttpClient) {}

  // Listar detalle servicios
  getAll(): Observable<DetalleServicio[]> {
    return this.http.get<DetalleServicio[]>(this.url);
  }

  // Buscar detalle servicio por ID
  getById(id: number): Observable<DetalleServicio> {
    return this.http.get<DetalleServicio>(`${this.url}/${id}`);
  }

  // Crear detalle servicio
  create(detalleServicio: DetalleServicio): Observable<DetalleServicio> {
    return this.http.post<DetalleServicio>(this.url, detalleServicio);
  }

  // Actualizar detalle servicio
  update(id: number, detalleServicio: DetalleServicio): Observable<DetalleServicio> {
    return this.http.put<DetalleServicio>(`${this.url}/${id}`, detalleServicio);
  }

  // Eliminar detalle servicio
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}

