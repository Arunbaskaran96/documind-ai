import { Component } from '@angular/core';
import { SidebarComponent } from '@documind-ai/shared/components/sidebar/sidebar.component';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [SidebarComponent],
  templateUrl: './search.component.html',
  styleUrl: './search.component.scss',
})
export class SearchComponent {}
