import { Almacen } from "./almacen";
import { Chofer } from "./chofer";
import { DetalleServicio } from "./detalle-servicio";
import { Servicio } from "./servicio";
import { UbicacionGPS } from "./ubicacion-gps";
import { Vehiculo } from "./vehiculo";

export class ServicioVehiculo {
 idservicioVehiculo?: number;
  idservicio?: number;
  idvehiculo?: number;
  idchofer?: number;
  idalmacen?: number;
  m3Arecoger?: number;
  // Navegación
  servicio?: Servicio;
  vehiculo?: Vehiculo;
  chofer?: Chofer;
  almacen?: Almacen;
  detalleServicios?: DetalleServicio[];
  ubicacionesGps?: UbicacionGPS[];
}
