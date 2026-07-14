import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { BookingService } from '../servicios/booking.service';
import { Reserva } from '../interfaces/reservation.interface';

@Component({
  selector: 'app-confirmacion',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './confirmacion.page.html',
  styleUrl: './confirmacion.page.scss',
})
export class ConfirmacionPage implements OnInit {
  reserva: Reserva | null = null;
  cargando = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private booking: BookingService
  ) {}

  ngOnInit(): void {
    const reservaId = this.route.snapshot.paramMap.get('reservaId');
    if (!reservaId) {
      this.router.navigate(['/menu']);
      return;
    }
    this.booking.obtenerReserva(reservaId).subscribe({
      next: (res) => {
        this.reserva = res.reserva;
        this.cargando = false;
      },
      error: () => {
        this.cargando = false;
      },
    });
  }

  irAMenu(): void {
    this.booking.reiniciarFlujo();
    this.router.navigate(['/menu']);
  }
}
