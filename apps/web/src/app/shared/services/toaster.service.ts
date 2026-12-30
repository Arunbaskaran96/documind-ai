import { Injectable, inject } from '@angular/core';
import { ToastrService } from '@openng/ngx-toastr';

@Injectable({
  providedIn: 'root',
})
export class ToasterService {
  private readonly toastr = inject(ToastrService);

  success(message: string, timeout = 3000): void {
    this.toastr.success(message, '', { timeOut: timeout });
  }

  warning(message: string, timeout = 3000): void {
    this.toastr.warning(message, '', { timeOut: timeout });
  }

  error(message: string, timeout = 3000): void {
    this.toastr.error(message, '', { timeOut: timeout });
  }

  info(message: string, timeout = 3000): void {
    this.toastr.info(message, '', { timeOut: timeout });
  }
}
