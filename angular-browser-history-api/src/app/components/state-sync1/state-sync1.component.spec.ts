import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StateSyncComponent } from './state-sync1.component';

describe('StateSyncComponent', () => {
  let component: StateSyncComponent;
  let fixture: ComponentFixture<StateSyncComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StateSyncComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StateSyncComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
