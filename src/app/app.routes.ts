import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'pokedex',
    loadComponent: () =>
      import('./features/pokedex/pokedex.component').then((m) => m.PokedexComponent),
  },
  { path: '**', redirectTo: '' },
];
