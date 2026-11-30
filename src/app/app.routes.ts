import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
    {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    loadComponent: () =>
      import('./components/login/login')
        .then(m => m.Login)
  },

   {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./components/dashboard/dashboard')
        .then(m => m.Dashboard)
  },

  {
    path: 'tasks',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./components/task-list/task-list')
        .then(m => m.TaskList)
  },

  {
    path: 'tasks/add',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./components/task-form/task-form')
        .then(m => m.TaskForm)
  },

  {
    path: 'tasks/edit/:id',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./components/task-form/task-form')
        .then(m => m.TaskForm)
  },

  {
    path: 'tasks/:id',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./components/task-details/task-details')
        .then(m => m.TaskDetails)
  },

  {
    path: 'profile',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./components/profile/profile')
         .then(m => m.Profile)
  },

  {
    path: '**',
    redirectTo: 'login'
  }
];
