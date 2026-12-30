import { Component } from '@angular/core';
import { SidebarComponent } from '@documind-ai/shared/components/sidebar/sidebar.component';

@Component({
  selector: 'app-documents',
  standalone: true,
  imports: [SidebarComponent],
  templateUrl: './documents.component.html',
  styleUrl: './documents.component.scss',
})
export class DocumentsComponent {}
