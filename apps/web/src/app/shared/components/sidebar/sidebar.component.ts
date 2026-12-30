import { Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '@documind-ai/core/services/auth.service';
import { ToasterService } from '@documind-ai/shared/services/toaster.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  private readonly _router = inject(Router);

  private readonly _authService = inject(AuthService);

  private readonly _destroyRef = inject(DestroyRef);

  private readonly _toasterService = inject(ToasterService);

  public logout(): void {
    this._authService
      .logout()
      .pipe(takeUntilDestroyed(this._destroyRef))
      .subscribe({
        next: () => {
          this._router.navigate(['/login']);
        },
        error: (error) => {
          this._toasterService.error('Logout failed.');
        },
      });
  }
}
