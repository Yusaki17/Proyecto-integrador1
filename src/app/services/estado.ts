import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Estado } from '../models/estado';

@Injectable({
  providedIn: 'root',
})
export class EstadoService {
url: string = 'http://localhost:9090/api/v1/estados';

  constructor(private http: HttpClient) {}

  // Listar estados
  getAll(): Observable<Estado[]> {
    return this.http.get<Estado[]>(this.url);
  }

  // Buscar estado por ID
  getById(id: number): Observable<Estado> {
    return this.http.get<Estado>(`${this.url}/${id}`);
  }

  // Crear estado
  create(estado: Estado): Observable<Estado> {
    return this.http.post<Estado>(this.url, estado);
  }

  // Actualizar estado
  update(id: number, estado: Estado): Observable<Estado> {
    return this.http.put<Estado>(`${this.url}/${id}`, estado);
  }

  // Eliminar estado
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}

