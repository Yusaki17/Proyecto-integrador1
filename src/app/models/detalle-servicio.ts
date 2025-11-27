import { Destinatario } from './destinatario';
import { Estado } from './estado';
import { ServicioVehiculo } from './servicio-vehiculo';
import { Ubigeo } from './ubigeo';

export interface DetalleServicio {
  iddetalleServicio?: number;
  iddestino?: number;
  idservicioVehiculos?: number;
  ventanaHI?: Date;
  ventanaHF?: Date;
  observaciones?: string;
  mDistribuidos?: number;
  idestado?: number;
  idubigeo?: number;

  destino?: Destinatario;
  servicioVehiculo?: ServicioVehiculo;
  estado?: Estado;
  ubigeo?: Ubigeo;
}
