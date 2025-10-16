import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';


// Interface pour typer la réponse de l'API
export interface SynthesisResponse {
  synthesis: string;
  meta: any;
  sources: {
    urls: string[];
    items: { title: string; link: string; source: string }[];
  };
  counts: {
    urls_total: number;
    articles_scraped: number;
    chars_prompt: number;
  };
}

@Component({
  selector: 'app-financial-scraper',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './financial-scraper.component.html',
  styleUrls: ['./financial-scraper.component.css']
})
export class FinancialScraperComponent {
  // --- État du composant ---
  showResults = false;
  isMoreOpen = false;
  isLoading = false;
  errorMessage: string | null = null;
  synthesisResult: SynthesisResponse | null = null;
  
  // --- Données du formulaire ---
  keywords: string = 'tendances du marché, analyse des actions';
  startDate: string = '2025-01-01';
  endDate: string = '2025-10-16';
  location: string = 'France';
  
  // URL de votre API Flask
  private apiUrl = 'http://localhost:8000/synthesis';

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  launchScraping(): void {
    console.log('Lancement du scraping...');
    this.isLoading = true;
    this.showResults = false;
    this.errorMessage = null;
    this.synthesisResult = null;

    const requestBody = {
      topic: this.keywords,
      date_from: this.startDate,
      date_to: this.endDate,
      place: this.location
    };

    this.http.post<SynthesisResponse>(this.apiUrl, requestBody).subscribe({
      next: (response) => {
        console.log('Réponse reçue:', response);
        this.synthesisResult = response;
        this.showResults = true;
        this.isLoading = false;
        this.cdr.detectChanges(); // ✅ AJOUTEZ CETTE LIGNE
      },
      error: (error) => {
        console.error('Erreur lors de l\'appel API:', error);
        this.errorMessage = 'Une erreur est survenue...';
        this.isLoading = false;
        this.cdr.detectChanges(); // ✅ AJOUTEZ CETTE LIGNE AUSSI
      }
    });
  }

  searchAgain(): void {
    this.showResults = false;
    this.synthesisResult = null;
    this.errorMessage = null;
  }

  formatSynthesis(text: string): string {
    if (!text) return '';

    // Sépare le texte en blocs en se basant sur le motif "# Titre"
    const blocks = text.split(/#\s+/).filter(block => block.trim().length > 0);

    const listItems = blocks.map(block => {
      // Sépare le titre du paragraphe
      const lines = block.trim().split('\n');
      const title = lines.shift()?.replace(/\*\*/g, '').trim() || '';
      const paragraph = lines.join(' ').trim();

      const cleanTitle = title.replace(/\*\*/g, '').replace(/###/g, '').trim();
      const cleanParagraph = paragraph.replace(/\*\*/g, '').replace(/###/g, '').trim();

      // Crée un élément de liste HTML
      if (cleanTitle != ''){
        return `
        <li>
          <div class="bullet"></div>
          <div>
            <h4>${cleanTitle}</h4>
            <p>${cleanParagraph}</p>
          </div>
        </li>
      `;
      }
      return '';
    }).join('');

    // Entoure le tout d'une balise <ul>
    return `<ul>${listItems}</ul>`;
  }
  
  get uniqueSources(): string[] {
    if (!this.synthesisResult) return [];
    
    if (this.synthesisResult.sources.items && this.synthesisResult.sources.items.length > 0) {
      const sources = this.synthesisResult.sources.items.map(item => item.source).filter(Boolean);
      if (sources.length > 0) {
        return [...new Set(sources)];
      }
    }

    if (this.synthesisResult.sources.urls && this.synthesisResult.sources.urls.length > 0) {
      const domains = this.synthesisResult.sources.urls.map(url => {
        try {
          return new URL(url).hostname.replace('www.', '');
        } catch (e) {
          return null;
        }
      }).filter(Boolean);
      return [...new Set(domains)] as string[];
    }
    
    return [];
  }
}