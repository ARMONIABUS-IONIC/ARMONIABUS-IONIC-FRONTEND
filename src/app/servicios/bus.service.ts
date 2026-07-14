import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Bus, FiltroBusqueda } from '../interfaces/bus.interface';
import { Asiento } from '../interfaces/seat.interface';

@Injectable({ providedIn: 'root' })
export class BusService {
  constructor(private api: ApiService) {}

  buscar(filtro: FiltroBusqueda): Observable<{ ok: boolean; total: number; buses: Bus[] }> {
    return this.api.get('/buses/buscar', filtro);
  }

  obtenerPorId(id: string): Observable<{ ok: boolean; bus: Bus }> {
    return this.api.get(`/buses/${id}`);
  }

  obtenerAsientos(busId: string): Observable<{ ok: boolean; total: number; asientos: Asiento[] }> {
    return this.api.get(`/asientos/bus/${busId}`);
  }

  reservarAsientoTemporal(asientoId: string): Observable<any> {
    return this.api.patch(`/asientos/${asientoId}/reservar`);
  }

  liberarAsiento(asientoId: string): Observable<any> {
    return this.api.patch(`/asientos/${asientoId}/liberar`);
  }
}
