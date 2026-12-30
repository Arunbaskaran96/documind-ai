import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from '@documind-ai/shared/components/sidebar/sidebar.component';

@Component({
  selector: 'app-project-layout',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent],
  templateUrl: './project-layout.component.html',
  styleUrl: './project-layout.component.scss',
})
export class ProjectLayoutComponent {}
