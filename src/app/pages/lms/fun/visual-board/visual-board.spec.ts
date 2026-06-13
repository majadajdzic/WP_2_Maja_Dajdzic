import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VisualBoard } from './visual-board';

describe('VisualBoard', () => {
  let component: VisualBoard;
  let fixture: ComponentFixture<VisualBoard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VisualBoard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VisualBoard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
