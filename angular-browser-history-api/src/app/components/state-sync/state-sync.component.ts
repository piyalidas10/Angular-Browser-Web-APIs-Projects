import { Component, computed, effect, inject, OnInit } from '@angular/core';
import { StateSyncService } from '../../services/state-sync.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-state-sync',
  imports: [CommonModule],
  templateUrl: './state-sync.component.html',
  styleUrl: './state-sync.component.scss'
})
export class StateSyncComponent {
  /**
   * derive these directly from the service signal
   * computed() is pure and read-only. It derives a value from other signals and always reflects the latest state — 
   * but it cannot be changed manually
   */
  category = computed(() => this.sync.uiState$().category);
  view = computed(() => this.sync.uiState$().view);
  private sync = inject(StateSyncService);  

  onCategoryChange(event: Event) {
    const category = (event.target as HTMLSelectElement).value;
    this.sync.updateState({ category });
  }

  setView(view: 'list' | 'grid') {
    this.sync.updateState({ view });
  }
}
