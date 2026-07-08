import { ExperencesComponent } from './experences.component';
import { ComponentFixture, TestBed } from '@angular/core/testing';

describe('Experences', () => {
  let component: ExperencesComponent;
  let fixture: ComponentFixture<ExperencesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExperencesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExperencesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
