export type EstadoAsiento = 'disponible' | 'reservado' | 'ocupado';

export interface Asiento {
  id: string;
  bus_id: string;
  numero: number;
  piso: number;
  estado: EstadoAsiento;
}
