import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home', 
    loadComponent: () => import('./home/home.page').then(m => m.HomePage)
  },
  {
    path: '', 
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'edit/:id',
    loadComponent: () => import('./edit/edit.page').then(m => m.EditPage)
  }
];