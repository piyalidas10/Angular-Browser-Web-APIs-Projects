import { isPlatformBrowser } from '@angular/common';
import { Inject, Injectable, PLATFORM_ID, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class NavigationGuardService {
  private isDirty = signal(false);

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    if (isPlatformBrowser(this.platformId)) {
        // This code will only run on the browser side.
        // Listen for browser Back/Forward
        // popstate event to handle navigation within SPA and outside SPA (e.g., back button) as well
        window.addEventListener('popstate', (event) => {
          if (this.isDirty()) {
            const confirmLeave = confirm(
              '⚠️ You have unsaved changes. Do you really want to leave this page?'
            );
            if (!confirmLeave) {
              // Cancel by pushing current state back
              window.history.pushState(null, '', location.href);
            } else {
              this.isDirty.set(false);
            }
          }
      });

      // Prevent full page reload or tab close
      window.addEventListener('beforeunload', (event) => {
        if (this.isDirty()) {
          event.preventDefault();
          event.returnValue = '';
        }
      });
    }
  }

  markDirty() {
    this.isDirty.set(true);
  }

  markClean() {
    this.isDirty.set(false);
  }

  get dirty() {
    return this.isDirty.asReadonly();
  }
}
