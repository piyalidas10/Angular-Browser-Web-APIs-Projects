import { Component, inject } from '@angular/core';
import { HistoryStateService } from '../../services/history-state.service';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  private history = inject(HistoryStateService);

  goBack() {
    this.history.back();
  }
  
  goForward() {
    this.history.forward();
  }
}
