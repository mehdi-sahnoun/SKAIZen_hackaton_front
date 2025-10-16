import { Component } from '@angular/core';
import { FinancialScraperComponent } from './financial-scraper/financial-scraper.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FinancialScraperComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'financial-scraper-app';
}