import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Vijitha Chandrasekhar | Lead Software Engineer',
    loadComponent: () =>
      import('./features/home/home.component').then((m) => m.HomeComponent)
  },
  {
    path: 'projects/:slug',
    title: 'Project Case Study | Vijitha Chandrasekhar',
    loadComponent: () =>
      import('./features/project-detail/project-detail.component').then(
        (m) => m.ProjectDetailComponent
      )
  },
  {
    path: '**',
    title: 'Page Not Found | Vijitha Chandrasekhar',
    loadComponent: () =>
      import('./features/not-found/not-found.component').then(
        (m) => m.NotFoundComponent
      )
  }
];
