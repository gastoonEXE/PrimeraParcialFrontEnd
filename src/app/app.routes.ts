// src/app/app.routes.ts
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home').then(m => m.HomeComponent),
  },
  {
    path: 'proveedores',
    loadComponent: () =>
      import('./features/proveedores/proveedores-lista/proveedores-lista').then(
        m => m.ProveedoresListaComponent
      ),
  },
  {
  path: 'productos',
  loadComponent: () =>
    import('./features/productos/productos-lista/productos-lista')
      .then(m => m.ProductosListaComponent),
  },
  {
  path: 'jaulas',
  loadComponent: () =>
    import('./features/jaulas/jaulas-lista/jaulas-lista')
      .then(m => m.JaulasListaComponent),
  },
  {
  path: 'turnos',
  loadComponent: () =>
    import('./features/turnos/turnos-lista/turnos-lista')
      .then(m => m.TurnosListaComponent),
  },
  {
  path: 'recepcion',
  loadComponent: () =>
    import('./features/recepcion/recepcion-lista/recepcion-lista')
      .then(m => m.RecepcionListaComponent),
  },
  { path: '**', redirectTo: '' },
];
