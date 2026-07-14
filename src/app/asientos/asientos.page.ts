import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { IonicModule, ToastController } from '@ionic/angular';
import { BusService } from '../servicios/bus.service';
import { BookingService } from '../servicios/booking.service';
import { Asiento } from '../interfaces/seat.interface';

@Component({
  selector: 'app-asientos',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './asientos.page.html',
  styleUrl: './asientos.page.scss',
})
export class AsientosPage implements OnInit {
  busId = '';
  asientos: Asiento[] = [];
  seleccionados: string[] = [];
  cargando = true;
  precio = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private busService: BusService,
    public booking: BookingService,
    private toastCtrl: ToastController
  ) {}

  ngOnInit(): void {
    this.busId = this.route.snapshot.paramMap.get('busId') || '';
    this.precio = this.booking.busSeleccionado()?.precio || 0;
    this.cargarAsientos();
  }

  cargarAsientos(): void {
    this.cargando = true;
    this.busService.obtenerAsientos(this.busId).subscribe({
      next: (res) => {
        this.asientos = res.asientos;
        this.cargando = false;
      },
      error: () => {
        this.cargando = false;
      },
    });
  }

  get pisos(): number[] {
    return [...new Set(this.asientos.map((a) => a.piso))].sort();
  }

  asientosPorPiso(piso: number): Asiento[] {
    return this.asientos.filter((a) => a.piso === piso).sort((a, b) => a.numero - b.numero);
  }

  estaSeleccionado(id: string): boolean {
    return this.seleccionados.includes(id);
  }

  toggleAsiento(asiento: Asiento): void {
    if (asiento.estado !== 'disponible' && !this.estaSeleccionado(asiento.id)) {
      return;
    }
    if (this.estaSeleccionado(asiento.id)) {
      this.seleccionados = this.seleccionados.filter((id) => id !== asiento.id);
    } else {
      this.seleccionados = [...this.seleccionados, asiento.id];
    }
  }

  get total(): number {
    return this.seleccionados.length * this.precio;
  }

  async continuar(): Promise<void> {
    if (this.seleccionados.length === 0) {
      const toast = await this.toastCtrl.create({
        message: 'Selecciona al menos un asiento para continuar',
        duration: 2000,
        color: 'danger',
      });
      await toast.present();
      return;
    }
    this.booking.asientosSeleccionados.set(this.seleccionados);
    this.router.navigate(['/pasajeros']);
  }
}
