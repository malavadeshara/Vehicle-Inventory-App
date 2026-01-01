import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginComponent } from './login';
import { AuthService } from '../../../services/auth.service';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { ElementRef } from '@angular/core';

/* ---------- Mock Classes ---------- */

class MockAuthService {
  login = jasmine.createSpy('login');
}

class MockRouter {
  navigate = jasmine.createSpy('navigate');
}

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let authService: MockAuthService;

  beforeAll(() => {
    // Mock global bootstrap.Toast
    (window as any).bootstrap = {
      Toast: function () {
        return { show: jasmine.createSpy('show') };
      }
    };
  });

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [
        { provide: AuthService, useClass: MockAuthService },
        { provide: Router, useClass: MockRouter }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    authService = TestBed.inject(AuthService) as unknown as MockAuthService;

    // Mock ViewChild toast element
    component.toastEl = new ElementRef(document.createElement('div'));

    fixture.detectChanges();
  });

  /* ---------- BASIC TEST ---------- */

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  /* ---------- FORM VALIDATION ---------- */

  it('should mark form invalid when empty', () => {
    component.onLogin();
    expect(component.loginForm.invalid).toBeTrue();
  });

  it('should be valid when email and password are provided', () => {
    component.loginForm.setValue({
      email: 'test@example.com',
      password: 'password123',
      rememberMe: false
    });

    expect(component.loginForm.valid).toBeTrue();
  });

  /* ---------- SUCCESS LOGIN ---------- */

  it('should call authService.login and show success toast on success', () => {
    authService.login.and.returnValue(of({}));

    spyOn(component, 'showToast');

    component.loginForm.setValue({
      email: 'test@example.com',
      password: 'password123',
      rememberMe: false
    });

    component.onLogin();

    expect(authService.login).toHaveBeenCalledWith({
      userEmail: 'test@example.com',
      password: 'password123'
    });

    expect(component.showToast).toHaveBeenCalledWith(
      'Login successful',
      'success'
    );
  });

  /* ---------- ERROR LOGIN ---------- */

  it('should show error toast when login fails', () => {
    authService.login.and.returnValue(
      throwError(() => ({
        error: { message: 'Invalid credentials' }
      }))
    );

    spyOn(component, 'showToast');

    component.loginForm.setValue({
      email: 'wrong@example.com',
      password: 'wrongpass',
      rememberMe: false
    });

    component.onLogin();

    expect(component.showToast).toHaveBeenCalledWith(
      'Invalid credentials',
      'danger'
    );
  });

  /* ---------- TOAST METHOD ---------- */

  it('should set toast message and type when showToast is called', () => {
    component.showToast('Test message', 'success');

    expect(component.toastMessage).toBe('Test message');
    expect(component.toastType).toBe('success');
  });
});