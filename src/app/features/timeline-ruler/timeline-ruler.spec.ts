import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TimelineRuler } from './timeline-ruler';

describe('TimelineRuler', () => {
  let component: TimelineRuler;
  let fixture: ComponentFixture<TimelineRuler>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TimelineRuler]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TimelineRuler);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
