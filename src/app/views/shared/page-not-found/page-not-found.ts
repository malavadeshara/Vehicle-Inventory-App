import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterModule],
  template: `
  <div class="text-center my-5">
    <h1 class="display-4">404</h1>
    <p>Page Not Found</p>
    <a routerLink="/vehicles" class="btn btn-primary">Go to Showroom</a>
  </div>
  `
})
export class NotFoundComponent {}