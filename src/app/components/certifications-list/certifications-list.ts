import { Component, ElementRef, HostListener, Inject, PLATFORM_ID, OnDestroy } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';

interface Certification {
  id: string;
  title: string;
  issuer: string;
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
  private isBrowser: boolean;

  certifications: Certification[] = [
    {
      id: '01', title: 'Responsive Web Design', issuer: 'freeCodeCamp',
      specifications: ['HTML5 Semantic Structuring', 'CSS3 Flexbox & Grid', 'Responsive Media Queries', 'Web Accessibility (a11y)']
    },
    {
      id: '02', title: 'JS Algorithms & Data Structures', issuer: 'freeCodeCamp',
      specifications: ['ES6+ Syntax', 'Object-Oriented Programming (OOP)', 'Algorithmic Problem Solving', 'Functional Programming']
    },
    {
      id: '03', title: 'Front End Development Libraries', issuer: 'freeCodeCamp',
      specifications: ['React Component Architecture', 'State Management (Redux)', 'CSS Frameworks (Tailwind)', 'Sass/SCSS Preprocessing']
    },
    {
      id: '04', title: 'Back End Development & APIs', issuer: 'freeCodeCamp',
      specifications: ['Node.js Runtime', 'Express.js Routing', 'MongoDB Database Management', 'Mongoose ODM']
    }
  ];

  constructor(
    private el: ElementRef,
    @Inject(PLATFORM_ID) platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    if (!this.isBrowser || this.isVisible) return;

    const rect = this.el.nativeElement.getBoundingClientRect();
    // Déclenchement quand la section est à 80% visible
    if (rect.top < window.innerHeight * 0.80) {
      this.isVisible = true;
    }
  }

  openDetails(cert: Certification) {
    this.selectedCert = cert;
    if (this.isBrowser) document.body.style.overflow = 'hidden';
  }

  closeDetails() {
    this.selectedCert = null;
    if (this.isBrowser) document.body.style.overflow = '';
  }

  ngOnDestroy() {
    if (this.isBrowser) document.body.style.overflow = '';
  }
}
