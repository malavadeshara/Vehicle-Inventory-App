import { Component, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

declare var bootstrap: any;

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './login.html'
})
export class LoginComponent {
  loginForm: FormGroup;
  toastMessage = '';
  toastType: 'success' | 'danger' = 'success';

  @ViewChild('toastEl') toastEl!: ElementRef;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      rememberMe: [false]
    });
  }

  showToast(message: string, type: 'success' | 'danger'): void {
    this.toastMessage = message;
    this.toastType = type;

    const toast = new bootstrap.Toast(this.toastEl.nativeElement, {
      delay: 3000
    });
    toast.show();
  }

  onLogin(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const { email, password } = this.loginForm.value;

    this.authService.login({
      userEmail: email,
      password
    }).subscribe({
      next: () => {
        this.showToast('Login successful', 'success');

        // Optional redirect
        // setTimeout(() => this.router.navigate(['/vehicles']), 1200);
      },
      error: (err) => {
        const message =
          err?.error?.message ||
          'Invalid email or password';

        this.showToast(message, 'danger');
      }
    });
  }
}