import { DetalleServicio } from "./detalle-servicio";
import { ServicioVehiculo } from "./servicio-vehiculo";

export class UbicacionGPS {
idubicacionGps?: number;
  distrito?: string;
  cordenadas?: string; // Formato: "lat,lng"
  ubicacion?: string;
  idservicioVehiculo?: number;
  iddetalleServicio?: number;
  // Navegación
  servicioVehiculo?: ServicioVehiculo;
  detalleServicio?: DetalleServicio;
}
