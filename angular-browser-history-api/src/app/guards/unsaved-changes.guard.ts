import { CanDeactivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { NavigationGuardService } from '../services/navigation-guard.service';

export const unsavedChangesGuard: CanDeactivateFn<unknown> = () => {
  const guard = inject(NavigationGuardService);
  if (guard.dirty()) {
    return confirm('⚠️ You have unsaved changes. Leave this page?');
  }
  return true;
};
