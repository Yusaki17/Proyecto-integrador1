import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Persona } from '../models/persona';

@Injectable({
  providedIn: 'root',
})
export class PersonaService {
url: string = 'http://localhost:9090/api/v1/personas';

  constructor(private http: HttpClient) {}

  // Listar personas
  getAll(): Observable<Persona[]> {
    return this.http.get<Persona[]>(this.url);
  }

  // Buscar persona por ID
  getById(id: number): Observable<Persona> {
    return this.http.get<Persona>(`${this.url}/${id}`);
  }

  // Crear persona
  create(persona: Persona): Observable<Persona> {
    return this.http.post<Persona>(this.url, persona);
  }

  // Actualizar persona
  update(id: number, persona: Persona): Observable<Persona> {
    return this.http.put<Persona>(`${this.url}/${id}`, persona);
  }

  // Eliminar persona
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}

