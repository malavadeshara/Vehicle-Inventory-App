import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.html'
})
export class NavbarComponent {

  constructor(private router: Router) {}

  logout() {
    // Clear auth data (example)
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}