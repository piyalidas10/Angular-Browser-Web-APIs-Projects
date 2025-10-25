import { isPlatformBrowser } from '@angular/common';
import { Inject, Injectable, PLATFORM_ID, signal } from '@angular/core';

interface UiState {
  category: string;
  view: 'list' | 'grid';
}

@Injectable({ providedIn: 'root' })
export class StateSyncService {
  private uiState = signal<UiState>({ category: 'all', view: 'list' });
  readonly uiState$ = this.uiState.asReadonly();

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    // Initialize from URL
    this.restoreFromUrl();

    if (isPlatformBrowser(this.platformId)) {
      // Listen for back/forward
      window.addEventListener('popstate', (event) => {
        const state = (event.state as UiState) ?? this.readFromUrl();
        if (state) this.uiState.set(state);
      });
    }
  }

  updateState(partial: Partial<UiState>) {
    const updated = { ...this.uiState(), ...partial };
    this.uiState.set(updated);

    // Update URL
    const url = this.buildUrl(updated);
    if (isPlatformBrowser(this.platformId)) {
      window.history.pushState(updated, '', url);
    }
  }

  private buildUrl(state: UiState): string {
    const params = new URLSearchParams({
      category: state.category,
      view: state.view,
    });
    return `?${params.toString()}`;
  }

  private restoreFromUrl() {
    const state = this.readFromUrl();
    this.uiState.set(state);
  }

  private readFromUrl(): UiState {
    const params = new URLSearchParams(location.search);
    return {
      category: params.get('category') || 'all',
      view: (params.get('view') as 'list' | 'grid') || 'list',
    };
  }
}
