import { Injectable, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { ApiService } from './api.service';
import {
  CredencialesLogin,
  DatosRegistro,
  RespuestaAuth,
  Usuario,
} from '../interfaces/user.interface';

const TOKEN_KEY = 'bus_reservas_token';
const USER_KEY = 'bus_reservas_usuario';

@Injectable({ providedIn: 'root' })
export class AuthService {
  // Señal reactiva con el usuario actual (o null si no hay sesión)
  usuarioActual = signal<Usuario | null>(this.obtenerUsuarioGuardado());

  constructor(private api: ApiService) {}

  registrar(datos: DatosRegistro): Observable<RespuestaAuth> {
    return this.api
      .post<RespuestaAuth>('/auth/registro', datos)
      .pipe(tap((res) => this.guardarSesion(res)));
  }

  login(credenciales: CredencialesLogin): Observable<RespuestaAuth> {
    return this.api
      .post<RespuestaAuth>('/auth/login', credenciales)
      .pipe(tap((res) => this.guardarSesion(res)));
  }

  obtenerPerfil(): Observable<{ ok: boolean; usuario: Usuario }> {
    return this.api.get('/auth/perfil');
  }

  cerrarSesion(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this.usuarioActual.set(null);
  }

  estaAutenticado(): boolean {
    return !!localStorage.getItem(TOKEN_KEY);
  }

  obtenerToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  private guardarSesion(res: RespuestaAuth): void {
    localStorage.setItem(TOKEN_KEY, res.token);
    localStorage.setItem(USER_KEY, JSON.stringify(res.usuario));
    this.usuarioActual.set(res.usuario);
  }

  private obtenerUsuarioGuardado(): Usuario | null {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  }
}
