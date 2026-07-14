import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { Bus, FiltroBusqueda } from '../interfaces/bus.interface';
import { BookingService } from '../servicios/booking.service';

@Component({
  selector: 'app-buses',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './buses.page.html',
  styleUrl: './buses.page.scss',
})
export class BusesPage {
  buses: Bus[] = [];
  filtro: Partial<FiltroBusqueda> = {};

  constructor(private router: Router, private booking: BookingService) {
    const nav = this.router.getCurrentNavigation();
    const state = (nav?.extras?.state || history.state) as { buses?: Bus[]; filtro?: FiltroBusqueda };
    this.buses = state?.buses || [];
    this.filtro = state?.filtro || {};
  }

  elegirBus(bus: Bus): void {
    this.booking.busSeleccionado.set(bus);
    this.router.navigate(['/asientos', bus.id]);
  }

  volverABuscar(): void {
    this.router.navigate(['/buscar']);
  }
}
