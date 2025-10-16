import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FinancialScraper } from './financial-scraper.component';

describe('FinancialScraper', () => {
  let component: FinancialScraper;
  let fixture: ComponentFixture<FinancialScraper>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FinancialScraper]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FinancialScraper);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
