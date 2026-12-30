import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { HttpErrorResponse } from '@angular/common/http';
import {
  email,
  FormField,
  form,
  required,
  minLength,
  maxLength,
  validate,
} from '@angular/forms/signals';
import { RegisterRequest } from '@documind-ai/shared/models/auth.models';
import { AuthService } from '@documind-ai/core/services/auth.service';
import { ToasterService } from '@documind-ai/shared/services/toaster.service';
import { finalize } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormField],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  private readonly authService = inject(AuthService);

  private readonly toasterService = inject(ToasterService);

  protected readonly isLoginLoading = signal(false);

  protected readonly isLoginButtonDisabled = computed(
    () => this.isLoginLoading() || this.loginForm().invalid(),
  );

  protected readonly isRegisterLoading = signal(false);

  protected readonly isRegisterButtonDisabled = computed(
    () => this.isRegisterLoading() || this.registrationForm().invalid(),
  );

  private readonly _destroyRef = inject(DestroyRef);

  private readonly _router = inject(Router);

  private readonly loginModel = signal({
    email: '',
    password: '',
    keepLoggedIn: false,
  });
  private readonly registrationModel = signal({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  public readonly loginForm = form(this.loginModel, (path) => {
    required(path.email, { message: 'Enter your email address.' });
    email(path.email, { message: 'Enter a valid email address.' });
    required(path.password, { message: 'Enter your password.' });
  });
  public readonly registrationForm = form(this.registrationModel, (path) => {
    required(path.name, { message: 'Enter your name.' });
    required(path.email, { message: 'Enter your email address.' });
    email(path.email, { message: 'Enter a valid email address.' });
    required(path.password, { message: 'Enter your password.' });
    minLength(path.password, 8, {
      message: 'Password must be at least 8 characters long.',
    });
    maxLength(path.password, 20, {
      message: 'Password must be at most 20 characters long.',
    });
    required(path.confirmPassword, { message: 'Confirm your password.' });
    minLength(path.confirmPassword, 8, {
      message: 'Confirm password must be at least 8 characters long.',
    });
    maxLength(path.confirmPassword, 20, {
      message: 'Confirm password must be at most 20 characters long.',
    });
    validate(path.confirmPassword, ({ value, valueOf }) => {
      const confirmPassword = value();
      const password = valueOf(path.password);
      if (confirmPassword !== password) {
        return {
          kind: 'passwordMismatch',
          message: 'Passwords do not match',
        };
      }
      return null;
    });
  });

  public readonly activeTab = signal<'sign-in' | 'create-account'>('sign-in');

  public readonly passwordVisible = signal(false);

  public readonly registrationPasswordVisible = signal(false);

  public readonly confirmPasswordVisible = signal(false);

  public onSubmit(event: SubmitEvent): void {
    event.preventDefault();
    if (this.isLoginLoading()) return;

    if (!this.loginForm().valid()) {
      this.loginForm().markAsTouched();
      return;
    }

    this.isLoginLoading.set(true);

    const { email, password } = this.loginForm().value();
    this.authService
      .login({ email, password })
      .pipe(
        finalize(() => this.isLoginLoading.set(false)),
        takeUntilDestroyed(this._destroyRef),
      )
      .subscribe({
        next: ({ message, token, user }) => {
          this.authService.authToken.set(token);
          this.authService.user.set(user);
          this.toasterService.success(message);
          this._router.navigate(['/dashboard']);
        },
        error: (error: unknown) => {
          this.authService.authToken.set(null);
          this.authService.user.set(null);
          console.error('Login failed:', error);
          const response =
            error instanceof HttpErrorResponse ? error.error : null;
          const message =
            typeof response === 'object' &&
            response !== null &&
            'message' in response &&
            typeof response.message === 'string'
              ? response.message
              : 'Login failed. Please try again.';
          this.toasterService.error(message);
        },
      });
  }

  public togglePasswordVisibility(): void {
    this.passwordVisible.update((visible) => !visible);
  }

  public toggleRegistrationPasswordVisibility(): void {
    this.registrationPasswordVisible.update((visible) => !visible);
  }

  public toggleConfirmPasswordVisibility(): void {
    this.confirmPasswordVisible.update((visible) => !visible);
  }

  public selectTab(tab: 'sign-in' | 'create-account'): void {
    this.activeTab.set(tab);
  }

  public onRegisterSubmit(event: SubmitEvent): void {
    event.preventDefault();
    if (this.isRegisterLoading()) return;

    if (!this.registrationForm().valid()) {
      this.registrationForm().markAsTouched();
      return;
    }

    const { name, email, password } = this.registrationForm().value();
    const registration: RegisterRequest = { name, email, password };

    this.isRegisterLoading.set(true);

    this.authService
      .register(registration)
      .pipe(
        finalize(() => this.isRegisterLoading.set(false)),
        takeUntilDestroyed(this._destroyRef),
      )
      .subscribe({
        next: ({ message }) => {
          this.toasterService.success(message);
          this.loginForm().reset({
            email: registration.email,
            password: registration.password,
            keepLoggedIn: false,
          });
          this.registrationForm().reset({
            name: '',
            email: '',
            password: '',
            confirmPassword: '',
          });
          this.selectTab('sign-in');
        },
        error: (error: unknown) => {
          const response =
            error instanceof HttpErrorResponse ? error.error : null;
          const message =
            typeof response === 'object' &&
            response !== null &&
            'message' in response &&
            typeof response.message === 'string'
              ? response.message
              : 'Registration failed. Please try again.';
          this.toasterService.error(message);
        },
      });
  }
}
