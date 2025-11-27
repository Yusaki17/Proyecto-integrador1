import { Cliente } from "./cliente";
import { Estado } from "./estado";
import { ServicioVehiculo } from "./servicio-vehiculo";
import { Usuario } from "./usuario";

export class Servicio {
 idservicio?: number;
  idcliente?: number;
  idusuario?: number;
  fecha?: Date;
  totalM3?: number;
  idestado?: number;
  // Navegación
  cliente?: Cliente;
  usuario?: Usuario;
  estado?: Estado;
  servicioVehiculos?: ServicioVehiculo[];
}
