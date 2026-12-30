import { Component } from '@angular/core';
import { SidebarComponent } from '@documind-ai/shared/components/sidebar/sidebar.component';

@Component({
  selector: 'app-ask-ai',
  standalone: true,
  imports: [SidebarComponent],
  templateUrl: './ask-ai.component.html',
  styleUrl: './ask-ai.component.scss',
})
export class AskAiComponent {}
