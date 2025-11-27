import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Ubigeo } from '../models/ubigeo';

@Injectable({
  providedIn: 'root',
})
export class UbigeoService {
url: string = 'http://localhost:9090/api/v1/ubigeos';

  constructor(private http: HttpClient) {}

  // Listar ubigeos
  getAll(): Observable<Ubigeo[]> {
    return this.http.get<Ubigeo[]>(this.url);
  }

  // Buscar ubigeo por ID
  getById(id: number): Observable<Ubigeo> {
    return this.http.get<Ubigeo>(`${this.url}/${id}`);
  }

  // Crear ubigeo
  create(ubigeo: Ubigeo): Observable<Ubigeo> {
    return this.http.post<Ubigeo>(this.url, ubigeo);
  }

  // Actualizar ubigeo
  update(id: number, ubigeo: Ubigeo): Observable<Ubigeo> {
    return this.http.put<Ubigeo>(`${this.url}/${id}`, ubigeo);
  }

  // Eliminar ubigeo
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}

