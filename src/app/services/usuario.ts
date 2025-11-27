import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Usuario } from '../models/usuario';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UsuarioService {
url: string = 'http://localhost:9090/api/v1/usuarios';

  constructor(private http: HttpClient) {}

  // Listar usuarios
  getAll(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(this.url);
  }

  // Buscar usuario por ID
  getById(id: number): Observable<Usuario> {
    return this.http.get<Usuario>(`${this.url}/${id}`);
  }

  // Crear usuario
  create(usuario: Usuario): Observable<Usuario> {
    return this.http.post<Usuario>(this.url, usuario);
  }

  // Actualizar usuario
  update(id: number, usuario: Usuario): Observable<Usuario> {
    return this.http.put<Usuario>(`${this.url}/${id}`, usuario);
  }

  // Eliminar usuario
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}

