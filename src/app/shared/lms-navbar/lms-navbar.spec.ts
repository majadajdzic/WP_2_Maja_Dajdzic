import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LmsNavbar } from './lms-navbar';

describe('LmsNavbar', () => {
  let component: LmsNavbar;
  let fixture: ComponentFixture<LmsNavbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LmsNavbar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LmsNavbar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
