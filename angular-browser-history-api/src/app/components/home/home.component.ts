import { Component } from '@angular/core';
import { HistoryStateComponent } from '../history-state/history-state.component';

@Component({
  selector: 'app-home',
  imports: [HistoryStateComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

}
