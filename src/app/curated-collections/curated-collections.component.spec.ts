import { CuratedCollectionsComponent } from './curated-collections.component';
import { ComponentFixture, TestBed } from '@angular/core/testing';

describe('CuratedCollections', () => {
  let component: CuratedCollectionsComponent;
  let fixture: ComponentFixture<CuratedCollectionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CuratedCollectionsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CuratedCollectionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
