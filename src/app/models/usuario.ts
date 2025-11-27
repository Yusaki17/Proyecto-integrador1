import { Persona } from "./persona";

export class Usuario {
idusuario?: number;
  nombre?: string;
  contraseña?: string; // ⚠️ Considerar hash en backend
  idpersona?: number;
  // Navegación
  persona?: Persona;
}
