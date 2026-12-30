import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  AuthResponse,
  AuthUser,
  LoginRequest,
  LogoutResponse,
  RegisterRequest,
  RegisterResponse,
  RefreshResponse,
} from './models/auth.models';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly authUrl = `${environment.apiBaseUrl}/auth`;

  readonly authToken = signal<string | null>(null);
  readonly user = signal<AuthUser | null>(null);

  login(credentials: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.authUrl}/login`,
      credentials,
      { withCredentials: true },
    );
  }

  register(user: RegisterRequest): Observable<RegisterResponse> {
    return this.http.post<RegisterResponse>(
      `${this.authUrl}/register`,
      user,
      { withCredentials: true },
    );
  }

  refresh(): Observable<RefreshResponse> {
    return this.http.post<RefreshResponse>(
      `${this.authUrl}/refresh`,
      null,
      { withCredentials: true },
    );
  }

  logout(): Observable<LogoutResponse> {
    return this.http.post<LogoutResponse>(
      `${this.authUrl}/logout`,
      null,
      { withCredentials: true },
    );
  }
}
