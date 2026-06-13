import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MailPopup } from './mail-popup';

describe('MailPopup', () => {
  let component: MailPopup;
  let fixture: ComponentFixture<MailPopup>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MailPopup]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MailPopup);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
