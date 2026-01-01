import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { catchError, tap, throwError } from 'rxjs';

import { RegisterRequest } from '../models/auth/register-request.model';
import { ApiResponse } from './../models/api-response.model';
import { TokenService } from './token.service';
import { LoginRequest } from '../models/auth/login-request.model';
import { AuthResponse } from '../models/auth/auth-response.model';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private readonly BASE_URL = 'https://localhost:7263/api/Auth';

  constructor(
    private http: HttpClient,
    private tokenService: TokenService,
    private router: Router
  ) {}

  register(payload: RegisterRequest) {
    return this.http
      .post<ApiResponse<any>>(`${this.BASE_URL}/register`, payload)
      .pipe(catchError(this.handleError));
  }

  login(payload: LoginRequest) {
    return this.http
      .post<AuthResponse>(`${this.BASE_URL}/login`, payload)
      .pipe(
        tap(res => {
          this.tokenService.setTokens(res.accessToken, res.refreshToken);
          this.router.navigate(['/vehicles']);
        }),
        catchError(this.handleError)
      );
  }

  logout() {
    return this.http.post(`${this.BASE_URL}/logout`, {}).pipe(
      tap(() => {
        this.tokenService.clearTokens();
        this.router.navigate(['/login']);
      })
    );
  }

  private handleError(error: HttpErrorResponse) {
    const message =
      typeof error.error === 'string'
        ? error.error
        : error.error?.message || 'Something went wrong';
    return throwError(() => message);
  }
}