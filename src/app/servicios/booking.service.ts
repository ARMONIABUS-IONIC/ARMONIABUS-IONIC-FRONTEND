import { Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { NuevaReserva, Pago, Reserva } from '../interfaces/reservation.interface';
import { Bus } from '../interfaces/bus.interface';

@Injectable({ providedIn: 'root' })
export class BookingService {
  // Estado del flujo de reserva en curso (bus elegido, asientos, pasajeros)
  busSeleccionado = signal<Bus | null>(null);
  asientosSeleccionados = signal<string[]>([]);
  pasajerosTemp = signal<any[]>([]);
  reservaActual = signal<Reserva | null>(null);

  constructor(private api: ApiService) {}

  crearReserva(datos: NuevaReserva): Observable<{ ok: boolean; mensaje: string; reserva: Reserva }> {
    return this.api.post('/reservas', datos);
  }

  obtenerReserva(id: string): Observable<{ ok: boolean; reserva: Reserva }> {
    return this.api.get(`/reservas/${id}`);
  }

  misReservas(): Observable<{ ok: boolean; total: number; reservas: Reserva[] }> {
    return this.api.get('/reservas/mis-reservas');
  }

  cancelarReserva(id: string): Observable<any> {
    return this.api.patch(`/reservas/${id}/cancelar`);
  }

  procesarPago(pago: Pago): Observable<{ ok: boolean; mensaje: string; pago: Pago }> {
    return this.api.post('/pagos', pago);
  }

  reiniciarFlujo(): void {
    this.busSeleccionado.set(null);
    this.asientosSeleccionados.set([]);
    this.pasajerosTemp.set([]);
    this.reservaActual.set(null);
  }
}
