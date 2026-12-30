import { Route } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { DocumentsComponent } from './documents/documents.component';
import { SearchComponent } from './search/search.component';
import { AskAiComponent } from './ask-ai/ask-ai.component';
import { authGuard } from '@documind-ai/core/guards/auth.guard';
import { ProjectLayoutComponent } from './project-layout/project-layout.component';

export const appRoutes: Route[] = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'login',
  },
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: '',
    component: ProjectLayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        component: DashboardComponent,
      },
      {
        path: 'documents',
        component: DocumentsComponent,
      },
      {
        path: 'search',
        component: SearchComponent,
      },
      {
        path: 'ask-ai',
        component: AskAiComponent,
      },
    ],
  },
];
