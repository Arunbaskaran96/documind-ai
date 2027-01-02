import { Component } from '@angular/core';
import { SidebarComponent } from '@documind-ai/shared/components/sidebar/sidebar.component';
import { Card } from '@org/shared-ui';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
  imports: [SidebarComponent, Card],
})
export class DashboardComponent {}
