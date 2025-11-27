import { Injectable } from '@angular/core';
import { Destinatario } from '../models/destinatario';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DestinatarioService {
url: string = 'http://localhost:9090/api/v1/destinatarios';

  constructor(private http: HttpClient) {}

  // Listar destinatarios
  getAll(): Observable<Destinatario[]> {
    return this.http.get<Destinatario[]>(this.url);
  }

  // Buscar destinatario por ID
  getById(id: number): Observable<Destinatario> {
    return this.http.get<Destinatario>(`${this.url}/${id}`);
  }

  // Crear destinatario
  create(destinatario: Destinatario): Observable<Destinatario> {
    return this.http.post<Destinatario>(this.url, destinatario);
  }

  // Actualizar destinatario
  update(id: number, destinatario: Destinatario): Observable<Destinatario> {
    return this.http.put<Destinatario>(`${this.url}/${id}`, destinatario);
  }

  // Eliminar destinatario
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}

