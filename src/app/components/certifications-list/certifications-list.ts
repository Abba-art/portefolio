import { Component, ElementRef, HostListener, Inject, PLATFORM_ID, OnDestroy, Renderer2, inject, computed } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { ThemeService } from '../../services/theme.service';
import { TRANSLATIONS } from '../../i18n/translations';

interface Certification {
  id: string;
  title: string;
  issuer: string;
  imageUrl: string;
  specifications: string[];
}

@Component({
  selector: 'app-certifications-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './certifications-list.html',
  styleUrl: './certifications-list.css'
})
export class CertificationsListComponent implements OnDestroy {
  isVisible = false;
  selectedCert: Certification | null = null;
  isDrawerOpen = false;

  private readonly themeService = inject(ThemeService);
  readonly t = computed(() => TRANSLATIONS[this.themeService.lang()].certifications);

  private isBrowser: boolean;
  private closeTimeout: any;

  certifications: Certification[] = [
    { id: '01', title: 'Legacy Responsive Web Design V8', issuer: 'freeCodeCamp', imageUrl: '/certifications/cert1.png', specifications: ['HTML5 Semantic Architecture', 'CSS3 Flexbox & CSS Grid', 'Responsive Media Queries', 'Web Accessibility (a11y)'] },
    { id: '02', title: 'Data Visualization V8', issuer: 'freeCodeCamp', imageUrl: '/certifications/cert2.png', specifications: ['D3.js Data Binding & SVGs', 'JSON/API Data Fetching', 'Dynamic Scales & Axes', 'Interactive Tooltips & Mappings'] },
    { id: '03', title: 'Front-End Development Libraries V8', issuer: 'freeCodeCamp', imageUrl: '/certifications/cert3.png', specifications: ['React Component Architecture', 'State Management (Redux)', 'Bootstrap & CSS Frameworks', 'Sass/SCSS Preprocessing'] },
    { id: '04', title: 'JavaScript Algorithms & Data Structures V8', issuer: 'freeCodeCamp', imageUrl: '/certifications/cert4.png', specifications: ['ES6+ Syntax & Features', 'Object-Oriented Programming (OOP)', 'Algorithmic Problem Solving', 'Functional Programming'] }
  ];

  constructor(
    private el: ElementRef,
    private renderer: Renderer2, // Bonne pratique Angular pour manipuler le DOM
    @Inject(PLATFORM_ID) platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    if (!this.isBrowser || this.isVisible) return;
    const rect = this.el.nativeElement.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.85) {
      this.isVisible = true;
    }
  }

  openDetails(cert: Certification) {
    clearTimeout(this.closeTimeout);
    this.selectedCert = cert;

    if (this.isBrowser) {
      this.renderer.setStyle(document.body, 'overflow', 'hidden');
    }

    // Délai minimal pour déclencher la transition CSS après la création du DOM
    setTimeout(() => this.isDrawerOpen = true, 10);
  }

  closeDetails() {
    this.isDrawerOpen = false;

    if (this.isBrowser) {
      this.renderer.removeStyle(document.body, 'overflow');
    }

    // Attente de la fin de l'animation CSS (400ms) avant destruction du composant
    this.closeTimeout = setTimeout(() => this.selectedCert = null, 400);
  }

  ngOnDestroy() {
    if (this.isBrowser) {
      this.renderer.removeStyle(document.body, 'overflow');
    }
    clearTimeout(this.closeTimeout);
  }
}
