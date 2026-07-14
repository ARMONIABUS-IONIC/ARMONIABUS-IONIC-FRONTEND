export interface Usuario {
  id: number;
  nombre: string;
  email: string;
  telefono?: string;
  dni?: string;
  creado_en?: string;
}

export interface RespuestaAuth {
  ok: boolean;
  mensaje: string;
  usuario: Usuario;
  token: string;
}

export interface CredencialesLogin {
  email: string;
  password: string;
}

export interface DatosRegistro {
  nombre: string;
  email: string;
  password: string;
  telefono?: string;
  dni?: string;
}
