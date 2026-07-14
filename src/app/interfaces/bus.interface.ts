export interface Bus {
  id: string;
  empresa: string;
  placa: string;
  origen: string;
  destino: string;
  fecha_salida: string;
  hora_salida: string;
  hora_llegada: string;
  precio: number;
  tipo_servicio: string;
  total_asientos: number;
  creado_en?: string;
}

export interface FiltroBusqueda {
  origen: string;
  destino: string;
  fecha: string;
}
