import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Servicio } from '../models/servicio';

@Injectable({
  providedIn: 'root',
})
export class ServicioService {
url: string = 'http://localhost:9090/api/v1/servicios';

  constructor(private http: HttpClient) {}

  // Listar servicios
  getAll(): Observable<Servicio[]> {
    return this.http.get<Servicio[]>(this.url);
  }

  // Buscar servicio por ID
  getById(id: number): Observable<Servicio> {
    return this.http.get<Servicio>(`${this.url}/${id}`);
  }

  // Crear servicio
  create(servicio: Servicio): Observable<Servicio> {
    return this.http.post<Servicio>(this.url, servicio);
  }

  // Actualizar servicio
  update(id: number, servicio: Servicio): Observable<Servicio> {
    return this.http.put<Servicio>(`${this.url}/${id}`, servicio);
  }

  // Eliminar servicio
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}

