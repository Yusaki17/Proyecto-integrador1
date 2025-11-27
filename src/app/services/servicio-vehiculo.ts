import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ServicioVehiculo } from '../models/servicio-vehiculo';

@Injectable({
  providedIn: 'root',
})
export class ServicioVehiculoService {
url: string = 'http://localhost:9090/api/v1/servicio-vehiculos';

  constructor(private http: HttpClient) {}

  // Listar servicios de vehículo
  getAll(): Observable<ServicioVehiculo[]> {
    return this.http.get<ServicioVehiculo[]>(this.url);
  }

  // Buscar servicio de vehículo por ID
  getById(id: number): Observable<ServicioVehiculo> {
    return this.http.get<ServicioVehiculo>(`${this.url}/${id}`);
  }

  // Crear servicio de vehículo
  create(servicioVehiculo: ServicioVehiculo): Observable<ServicioVehiculo> {
    return this.http.post<ServicioVehiculo>(this.url, servicioVehiculo);
  }

  // Actualizar servicio de vehículo
  update(id: number, servicioVehiculo: ServicioVehiculo): Observable<ServicioVehiculo> {
    return this.http.put<ServicioVehiculo>(`${this.url}/${id}`, servicioVehiculo);
  }

  // Eliminar servicio de vehículo
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}

