import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Vehiculo } from '../models/vehiculo';

@Injectable({
  providedIn: 'root',
})
export class VehiculoService {
url: string = 'http://localhost:9090/api/v1/vehiculos';

  constructor(private http: HttpClient) {}

  // Listar vehículos
  getAll(): Observable<Vehiculo[]> {
    return this.http.get<Vehiculo[]>(this.url);
  }

  // Buscar vehículo por ID
  getById(id: number): Observable<Vehiculo> {
    return this.http.get<Vehiculo>(`${this.url}/${id}`);
  }

  // Crear vehículo
  create(vehiculo: Vehiculo): Observable<Vehiculo> {
    return this.http.post<Vehiculo>(this.url, vehiculo);
  }

  // Actualizar vehículo
  update(id: number, vehiculo: Vehiculo): Observable<Vehiculo> {
    return this.http.put<Vehiculo>(`${this.url}/${id}`, vehiculo);
  }

  // Eliminar vehículo
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}

