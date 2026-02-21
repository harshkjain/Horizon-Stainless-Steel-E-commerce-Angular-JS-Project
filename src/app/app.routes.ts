import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () =>
      import('./user-login/login/login').then((m) => m.Login),
  },
  {
    path: 'home',
    loadComponent: () =>
      import('./home/home-page/home-page').then((m) => m.HomePage),
  },
  {
    path: 'products',
    loadComponent: () =>
      import('./product-catalogue/product-list/product-list').then(
        (m) => m.ProductList
      ),
  },
  { path: '**', redirectTo: 'home' },
];
