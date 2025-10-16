import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-financial-scraper',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './financial-scraper.component.html',
  styleUrls: ['./financial-scraper.component.css'] 
})
export class FinancialScraperComponent {
  
  showResults = false;

  launchScraping(): void {
    console.log("Lancement du scraping...");
    this.showResults = true;
  }

  searchAgain(): void {
    this.showResults = false;
  }
}