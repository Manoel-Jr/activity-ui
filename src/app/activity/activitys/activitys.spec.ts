import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Activitys } from './activitys';

describe('Activitys', () => {
  let component: Activitys;
  let fixture: ComponentFixture<Activitys>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Activitys],
    }).compileComponents();

    fixture = TestBed.createComponent(Activitys);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
