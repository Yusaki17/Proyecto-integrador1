import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Cliente } from '../models/cliente';

@Injectable({
  providedIn: 'root',
})
export class ClienteService {
url: string = 'http://localhost:9090/api/v1/clientes';

  constructor(private http: HttpClient) {}

  // Listar clientes
  getAll(): Observable<Cliente[]> {
    return this.http.get<Cliente[]>(this.url);
  }

  // Buscar cliente por ID
  getById(id: number): Observable<Cliente> {
    return this.http.get<Cliente>(`${this.url}/${id}`);
  }

  // Crear cliente
  create(cliente: Cliente): Observable<Cliente> {
    return this.http.post<Cliente>(this.url, cliente);
  }

  // Actualizar cliente
  update(id: number, cliente: Cliente): Observable<Cliente> {
    return this.http.put<Cliente>(`${this.url}/${id}`, cliente);
  }

  // Eliminar cliente
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}

