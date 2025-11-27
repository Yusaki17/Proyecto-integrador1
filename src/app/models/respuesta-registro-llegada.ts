export interface RespuestaRegistroLlegada {
  success: boolean;
  mensaje: string;
  fechaHora: string;
  notificacionEnviadaA: string;
  estado: string;
}