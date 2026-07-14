import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { AuthService } from '../servicios/auth.service';
import { BookingService } from '../servicios/booking.service';
import { Reserva } from '../interfaces/reservation.interface';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './menu.page.html',
  styleUrl: './menu.page.scss',
})
export class MenuPage {
  reservas: Reserva[] = [];
  cargando = true;

  constructor(
    public auth: AuthService,
    private booking: BookingService,
    private router: Router
  ) {}

  ionViewWillEnter(): void {
    this.cargarReservas();
  }

  cargarReservas(): void {
    this.cargando = true;
    this.booking.misReservas().subscribe({
      next: (res) => {
        this.reservas = res.reservas || [];
        this.cargando = false;
      },
      error: () => {
        this.cargando = false;
      },
    });
  }

  buscarPasajes(): void {
    this.router.navigate(['/buscar']);
  }

  cerrarSesion(): void {
    this.auth.cerrarSesion();
    this.router.navigate(['/login']);
  }

  colorEstado(estado: string): string {
    switch (estado) {
      case 'confirmada':
        return 'success';
      case 'cancelada':
        return 'danger';
      default:
        return 'warning';
    }
  }
}
