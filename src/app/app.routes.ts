import { Routes } from '@angular/router';
import { authGuard } from './guard/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'bienvenida', pathMatch: 'full' },
  {
    path: 'bienvenida',
    loadComponent: () => import('./bienvenida/bienvenida.page').then((m) => m.BienvenidaPage),
  },
  {
    path: 'login',
    loadComponent: () => import('./login/login.page').then((m) => m.LoginPage),
  },
  {
    path: 'register',
    loadComponent: () => import('./register/register.page').then((m) => m.RegisterPage),
  },
  {
    path: 'menu',
    loadComponent: () => import('./menu/menu.page').then((m) => m.MenuPage),
    canActivate: [authGuard],
  },
  {
    path: 'buscar',
    loadComponent: () => import('./buscar/buscar.page').then((m) => m.BuscarPage),
    canActivate: [authGuard],
  },
  {
    path: 'buses',
    loadComponent: () => import('./buses/buses.page').then((m) => m.BusesPage),
    canActivate: [authGuard],
  },
  {
    path: 'asientos/:busId',
    loadComponent: () => import('./asientos/asientos.page').then((m) => m.AsientosPage),
    canActivate: [authGuard],
  },
  {
    path: 'pasajeros',
    loadComponent: () => import('./pasajeros/pasajeros.page').then((m) => m.PasajerosPage),
    canActivate: [authGuard],
  },
  {
    path: 'pago',
    loadComponent: () => import('./pago/pago.page').then((m) => m.PagoPage),
    canActivate: [authGuard],
  },
  {
    path: 'confirmacion/:reservaId',
    loadComponent: () => import('./confirmacion/confirmacion.page').then((m) => m.ConfirmacionPage),
    canActivate: [authGuard],
  },
  { path: '**', redirectTo: 'bienvenida' },
];
