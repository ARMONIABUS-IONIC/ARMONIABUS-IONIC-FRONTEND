import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { BookingService } from '../servicios/booking.service';

@Component({
  selector: 'app-pasajeros',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, IonicModule],
  templateUrl: './pasajeros.page.html',
  styleUrl: './pasajeros.page.scss',
})
export class PasajerosPage implements OnInit {
  form: FormGroup;
  asientos: string[] = [];
  errorMensaje = '';
  cargando = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    public booking: BookingService
  ) {
    this.form = this.fb.group({ pasajeros: this.fb.array([]) });
  }

  ngOnInit(): void {
    this.asientos = this.booking.asientosSeleccionados();
    if (this.asientos.length === 0) {
      this.router.navigate(['/buscar']);
      return;
    }
    this.asientos.forEach(() => this.agregarPasajero());
  }

  get pasajerosArray(): FormArray {
    return this.form.get('pasajeros') as FormArray;
  }

  agregarPasajero(): void {
    this.pasajerosArray.push(
      this.fb.group({
        nombre: ['', Validators.required],
        apellido: ['', Validators.required],
        dni: ['', [Validators.required, Validators.minLength(8)]],
        edad: [''],
      })
    );
  }

  campos(i: number) {
    return (this.pasajerosArray.at(i) as FormGroup).controls;
  }

  continuar(): void {
    this.errorMensaje = '';
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.errorMensaje = 'Completa los datos de todos los pasajeros';
      return;
    }

    const bus = this.booking.busSeleccionado();
    if (!bus) {
      this.router.navigate(['/buscar']);
      return;
    }

    // Guardamos temporalmente los datos de los pasajeros para el paso de pago
    this.booking.pasajerosTemp.set(this.pasajerosArray.value);
    this.router.navigate(['/pago']);
  }
}
