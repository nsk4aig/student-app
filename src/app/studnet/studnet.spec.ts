import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Studnet } from './studnet';

describe('Studnet', () => {
  let component: Studnet;
  let fixture: ComponentFixture<Studnet>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Studnet]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Studnet);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
