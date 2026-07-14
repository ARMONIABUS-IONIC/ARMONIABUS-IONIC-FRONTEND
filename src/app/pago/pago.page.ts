import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { IonicModule, LoadingController } from '@ionic/angular';
import { BookingService } from '../servicios/booking.service';

@Component({
  selector: 'app-pago',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, IonicModule],
  templateUrl: './pago.page.html',
  styleUrl: './pago.page.scss',
})
export class PagoPage implements OnInit {
  form: FormGroup;
  metodo: 'tarjeta' | 'yape' | 'plin' | 'efectivo' = 'tarjeta';
  errorMensaje = '';
  cargando = false;
  total = 0;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    public booking: BookingService,
    private loadingCtrl: LoadingController
  ) {
    this.form = this.fb.group({
      numeroTarjeta: [''],
      nombreTitular: [''],
      vencimiento: [''],
      cvv: [''],
    });
  }

  ngOnInit(): void {
    const bus = this.booking.busSeleccionado();
    const asientos = this.booking.asientosSeleccionados();
    if (!bus || asientos.length === 0) {
      this.router.navigate(['/buscar']);
      return;
    }
    this.total = bus.precio * asientos.length;
  }

  seleccionarMetodo(metodo: typeof this.metodo): void {
    this.metodo = metodo;
    if (metodo === 'tarjeta') {
      this.form = this.fb.group({
        numeroTarjeta: ['', [Validators.required, Validators.minLength(16)]],
        nombreTitular: ['', Validators.required],
        vencimiento: ['', Validators.required],
        cvv: ['', [Validators.required, Validators.minLength(3)]],
      });
    } else {
      this.form = this.fb.group({});
    }
  }

  async pagar(): Promise<void> {
    this.errorMensaje = '';
    if (this.metodo === 'tarjeta' && this.form.invalid) {
      this.form.markAllAsTouched();
      this.errorMensaje = 'Completa los datos de la tarjeta';
      return;
    }

    const bus = this.booking.busSeleccionado();
    const asientos = this.booking.asientosSeleccionados();
    const pasajeros = this.booking.pasajerosTemp();
    if (!bus) return;

    this.cargando = true;
    const loading = await this.loadingCtrl.create({ message: 'Creando tu reserva...' });
    await loading.present();

    this.booking
      .crearReserva({
        bus_id: bus.id,
        asientos,
        pasajeros: pasajeros.map((p: any) => ({
          nombre: p.nombre,
          apellido: p.apellido,
          dni: p.dni,
          edad: p.edad || undefined,
        })),
      })
      .subscribe({
        next: (resReserva) => {
          this.booking
            .procesarPago({
              reserva_id: resReserva.reserva.id,
              metodo: this.metodo,
              monto: this.total,
            })
            .subscribe({
              next: async () => {
                await loading.dismiss();
                this.cargando = false;
                this.router.navigate(['/confirmacion', resReserva.reserva.id]);
              },
              error: async (err) => {
                await loading.dismiss();
                this.cargando = false;
                this.errorMensaje = err?.error?.mensaje || 'No se pudo procesar el pago';
              },
            });
        },
        error: async (err) => {
          await loading.dismiss();
          this.cargando = false;
          this.errorMensaje = err?.error?.mensaje || 'No se pudo crear la reserva';
        },
      });
  }
}
