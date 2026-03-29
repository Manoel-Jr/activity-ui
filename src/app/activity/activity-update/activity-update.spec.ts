import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActivityUpdate } from './activity-update';

describe('ActivityUpdate', () => {
  let component: ActivityUpdate;
  let fixture: ComponentFixture<ActivityUpdate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ActivityUpdate],
    }).compileComponents();

    fixture = TestBed.createComponent(ActivityUpdate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
