import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UbicacionGPS } from '../models/ubicacion-gps';

@Injectable({
  providedIn: 'root',
})
export class UbicacionGPSService {
url: string = 'http://localhost:9090/api/v1/ubicacion-gps';

  constructor(private http: HttpClient) {}

  // Listar ubicaciones GPS
  getAll(): Observable<UbicacionGPS[]> {
    return this.http.get<UbicacionGPS[]>(this.url);
  }

  // Buscar ubicacion GPS por ID
  getById(id: number): Observable<UbicacionGPS> {
    return this.http.get<UbicacionGPS>(`${this.url}/${id}`);
  }

  // Crear ubicacion GPS
  create(ubicacionGPS: UbicacionGPS): Observable<UbicacionGPS> {
    return this.http.post<UbicacionGPS>(this.url, ubicacionGPS);
  }

  // Actualizar ubicacion GPS
  update(id: number, ubicacionGPS: UbicacionGPS): Observable<UbicacionGPS> {
    return this.http.put<UbicacionGPS>(`${this.url}/${id}`, ubicacionGPS);
  }

  // Eliminar ubicacion GPS
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}

