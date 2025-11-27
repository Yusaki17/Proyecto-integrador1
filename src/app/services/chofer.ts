import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Chofer } from '../models/chofer';

@Injectable({
  providedIn: 'root',
})
export class ChoferService {
url: string = 'http://localhost:9090/api/v1/choferes';

  constructor(private http: HttpClient) {}

  // Listar choferes
  getAll(): Observable<Chofer[]> {
    return this.http.get<Chofer[]>(this.url);
  }

  // Buscar chofer por ID
  getById(id: number): Observable<Chofer> {
    return this.http.get<Chofer>(`${this.url}/${id}`);
  }

  // Crear chofer
  create(chofer: Chofer): Observable<Chofer> {
    return this.http.post<Chofer>(this.url, chofer);
  }

  // Actualizar chofer
  update(id: number, chofer: Chofer): Observable<Chofer> {
    return this.http.put<Chofer>(`${this.url}/${id}`, chofer);
  }

  // Eliminar chofer
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
