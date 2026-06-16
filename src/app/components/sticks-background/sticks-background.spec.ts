import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SticksBackground } from './sticks-background';

describe('SticksBackground', () => {
  let component: SticksBackground;
  let fixture: ComponentFixture<SticksBackground>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SticksBackground],
    }).compileComponents();

    fixture = TestBed.createComponent(SticksBackground);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
