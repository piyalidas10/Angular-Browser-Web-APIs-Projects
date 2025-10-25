import { Component, effect, inject } from '@angular/core';
import { NavigationGuardService } from '../../services/navigation-guard.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  imports: [FormsModule, CommonModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent {
  dirty = false;
  private guard = inject(NavigationGuardService);

  constructor() {
    effect(() => {
      this.dirty = this.guard.dirty();
    });
  }

  onChange() {
    this.guard.markDirty();
  }

  onSubmit() {
    alert('✅ Profile saved!');
    this.guard.markClean();
  }
  
}
