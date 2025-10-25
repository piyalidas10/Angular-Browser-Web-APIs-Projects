import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { ProfileComponent } from './components/profile/profile.component';
import { unsavedChangesGuard } from './guards/unsaved-changes.guard';
import { StateSyncComponent } from './components/state-sync/state-sync.component';

export const routes: Routes = [
  { path: 'home', component: HomeComponent },
  {
    path: 'profile',
    component: ProfileComponent,
    canDeactivate: [unsavedChangesGuard],
  },
  { path: 'product', component: StateSyncComponent },
  { path: '**', redirectTo: 'home' },
];