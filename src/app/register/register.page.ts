import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { IonicModule, LoadingController } from '@ionic/angular';
import { AuthService } from '../servicios/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, IonicModule],
  templateUrl: './register.page.html',
  styleUrl: './register.page.scss',
})
export class RegisterPage {
  form: FormGroup;
  mostrarPassword = false;
  errorMensaje = '';
  cargando = false;

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
    private loadingCtrl: LoadingController
  ) {
    this.form = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      telefono: [''],
      dni: [''],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  get f() {
    return this.form.controls;
  }

  async registrar(): Promise<void> {
    this.errorMensaje = '';
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.cargando = true;
    const loading = await this.loadingCtrl.create({ message: 'Creando tu cuenta...' });
    await loading.present();

    this.auth.registrar(this.form.value).subscribe({
      next: async () => {
        await loading.dismiss();
        this.cargando = false;
        this.router.navigate(['/menu']);
      },
      error: async (err) => {
        await loading.dismiss();
        this.cargando = false;
        this.errorMensaje = err?.error?.mensaje || 'No se pudo completar el registro.';
      },
    });
  }

  irALogin(): void {
    this.router.navigate(['/login']);
  }
}
