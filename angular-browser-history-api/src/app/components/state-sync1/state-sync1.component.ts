import { Component, inject, linkedSignal } from '@angular/core';
import { StateSyncService } from '../../services/state-sync.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-state-sync1',
  imports: [CommonModule],
  templateUrl: './state-sync1.component.html',
  styleUrl: './state-sync1.component.scss'
})
export class StateSyncComponent1 {
  /**
   * linkedSignal creates 2-way bindings between component and service
   * linkedSignal() is writable and resettable. 
   * You can override the value manually, but it will re-evaluate and reset when its dependencies change.
   * 
   * This is an advanced API form where the computation has access to the previous value of the signal and the computation result.
   * Note: The computation is reactive, meaning the linked signal will automatically update whenever any of the signals used within the computation change.
   */
  category = linkedSignal({
    source: () => this.sync.uiState$().category,
    computation: (category) => category
  });

  view = linkedSignal({
    source: () => this.sync.uiState$().view,
    computation: (view) => view
  });
  private sync = inject(StateSyncService); 

  onCategoryChange(event: Event) {
    const category = (event.target as HTMLSelectElement).value;
    this.sync.updateState({ category });
  }

  setView(view: 'list' | 'grid') {
    this.sync.updateState({ view });
  }
}
