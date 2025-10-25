import { Component, computed, effect, inject, OnInit } from '@angular/core';
import { HistoryStateService } from '../../services/history-state.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-history-state',
  imports: [CommonModule],
  templateUrl: './history-state.component.html',
  styleUrl: './history-state.component.scss'
})
export class HistoryStateComponent {

  private history = inject(HistoryStateService);

  filter = computed(() => this.history.state$().filter);
  page = computed(() => this.history.state$().page);


  constructor() {
    this.history.initFromUrl();
  }

  onFilterChange(event: Event) {
    const filter = (event.target as HTMLInputElement).value;
    this.history.updateState({ filter });
  }

  nextPage() {
    this.history.updateState({ page: this.page() + 1 });
  }
}
