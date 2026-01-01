import { Routes } from '@angular/router';

import { LoginComponent } from './views/auth/login/login';
import { RegisterComponent } from './views/auth/register/register';

import { VehicleListComponent } from './views/vehicle/vehicle-list/vehicle-list';
import { VehicleDetailComponent } from './views/vehicle/vehicle-detail/vehicle-detail';

import { NotFoundComponent } from './views/shared/page-not-found/page-not-found';

import { authGuard } from './guards/auth.guard';
import { guestGuard } from './guards/guest.guard';

export const routes: Routes = [

  /* Default route */
  {
    path: '',
    redirectTo: 'vehicles',
    pathMatch: 'full'
  },

  /* Guest-only routes */
  {
    path: 'login',
    component: LoginComponent,
    canActivate: [guestGuard]
  },
  {
    path: 'register',
    component: RegisterComponent,
    canActivate: [guestGuard]
  },

  /* Authenticated routes */
  {
    path: 'vehicles',
    component: VehicleListComponent,
    canActivate: [authGuard]
  },
  {
    path: 'vehicles/:id',
    component: VehicleDetailComponent,
    canActivate: [authGuard]
  },

  /* 404 route — MUST be last */
  {
    path: '**',
    component: NotFoundComponent
  }
];