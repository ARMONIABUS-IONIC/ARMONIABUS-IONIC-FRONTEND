import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { BusService } from '../servicios/bus.service';

@Component({
  selector: 'app-buscar',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, IonicModule],
  templateUrl: './buscar.page.html',
  styleUrl: './buscar.page.scss',
})
export class BuscarPage {
  form: FormGroup;
  errorMensaje = '';
  cargando = false;

  ciudades = [
    'Lima', 'Arequipa', 'Trujillo', 'Chiclayo', 'Piura',
    'Cusco', 'Huancayo', 'Ica', 'Tacna', 'Puno',
  ];

  constructor(
    private fb: FormBuilder,
    private busService: BusService,
    private router: Router
  ) {
    const hoy = new Date().toISOString().slice(0, 10);
    this.form = this.fb.group({
      origen: ['', Validators.required],
      destino: ['', Validators.required],
      fecha: [hoy, Validators.required],
    });
  }

  get f() {
    return this.form.controls;
  }

  intercambiar(): void {
    const { origen, destino } = this.form.value;
    this.form.patchValue({ origen: destino, destino: origen });
  }

  buscar(): void {
    this.errorMensaje = '';
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    if (this.form.value.origen === this.form.value.destino) {
      this.errorMensaje = 'El origen y destino no pueden ser iguales';
      return;
    }

    this.cargando = true;
    this.busService.buscar(this.form.value).subscribe({
      next: (res) => {
        this.cargando = false;
        this.router.navigate(['/buses'], { state: { buses: res.buses, filtro: this.form.value } });
      },
      error: (err) => {
        this.cargando = false;
        this.errorMensaje = err?.error?.mensaje || 'No se pudo realizar la búsqueda';
      },
    });
  }
}
