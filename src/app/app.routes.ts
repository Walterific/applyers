import { Routes } from '@angular/router';

export const routes: Routes = [
  { path : 'home', loadComponent: () => import('./components/home/home').then(m => m.Home) },
  { path : 'about', loadComponent: () => import('./components/about/about').then(m => m.About) },
  { path : 'projects', loadComponent: () => import('./components/projects/projects').then(m => m.Projects) },
  { path : 'contact', loadComponent: () => import('./components/contact/contact').then(m => m.Contact) },
  { path : '', redirectTo: '/home', pathMatch: 'full' },
  { path : '**', redirectTo: '/home', pathMatch: 'full' }
];
