export interface Proveedor {
  idProveedor: number;
  nombre: string;
}
export interface Producto {
  idProducto: number;
  nombre: string;
}
export interface Jaula {
  idJaula: number;
  nombre: string;
  enUso: 'S' | 'N';
}
export interface Turno {
  idTurno: number;
  fecha: string; // yyyy-mm-dd
  horaInicioAgendamiento: string; // "07:00", "07:30", ...
  horaFinAgendamiento: string;
  idProveedor: number;
  idJaula: number | null; // null hasta iniciar recepción
  horaInicioRecepcion?: string | null; // ISO o "HH:mm"
  horaFinRecepcion?: string | null;
}

export interface TurnoDetalle {
  idTurno: number;
  idProducto: number;
  cantidad: number;
}
