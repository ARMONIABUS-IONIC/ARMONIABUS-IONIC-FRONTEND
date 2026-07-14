export interface Pasajero {
  id?: string;
  reserva_id?: string;
  asiento_id: string;
  nombre: string;
  apellido: string;
  dni: string;
  edad?: number;
}

export interface Pago {
  id?: string;
  reserva_id: string;
  metodo: 'tarjeta' | 'yape' | 'plin' | 'efectivo';
  monto: number;
  estado?: string;
  codigo_transaccion?: string;
}

export interface Reserva {
  id: string;
  usuario_id: number;
  bus_id: string;
  estado: 'pendiente' | 'confirmada' | 'cancelada';
  total: number;
  creado_en?: string;
  pasajeros?: Pasajero[];
  pagos?: Pago[];
}

export interface NuevaReserva {
  bus_id: string;
  asientos: string[];
  pasajeros: Omit<Pasajero, 'asiento_id' | 'id' | 'reserva_id'>[];
}
