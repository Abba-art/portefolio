import {
  Component,
  ElementRef,
  AfterViewInit,
  OnDestroy,
  Inject,
  PLATFORM_ID,
  Renderer2,
  ChangeDetectorRef,
  HostListener,
  inject,
  computed,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ThemeService } from '../../services/theme.service';
import { TRANSLATIONS } from '../../i18n/translations';

export interface Certification {
  id: string;
  title: { fr: string; en: string };
  issuer: string;
  date?: string;
  credentialId?: string;
  imageUrl: string;
  altText: { fr: string; en: string };
  specifications: { fr: string[]; en: string[] };
}

export const CERTIFICATIONS_DATA: Certification[] = [
  {
    id: '01',
    title: {
      fr: 'Introduction de sensibilisation à la cybersécurité',
      en: 'Introduction to Cybersecurity Awareness',
    },
    issuer: 'HP LIFE | HP Foundation',
    date: '2026-10-01',
    credentialId: 'e417da4b-611c-4c11-b347-f1088e761546',
    imageUrl: '/certifications/hp-life-cybersecurity-awareness.jpg',
    altText: {
      fr: 'Certificat HP LIFE de Djibrila Ibrahim - Introduction de sensibilisation à la cybersécurité',
      en: 'HP LIFE Certificate for Djibrila Ibrahim - Introduction to Cybersecurity Awareness',
    },
    specifications: {
      fr: [
        'Identification des menaces courantes (phishing, malwares, ingénierie sociale)',
        'Protection des données et hygiène numérique en entreprise',
        'Bonnes pratiques de sécurisation des comptes et réseaux',
        'Gestion des risques et sensibilisation aux vulnérabilités',
      ],
      en: [
        'Common threat recognition (phishing, malware, social engineering)',
        'Data protection and enterprise digital hygiene',
        'Account and network security best practices',
        'Risk awareness and vulnerability mitigation',
      ],
    },
  },
  {
    id: '02',
    title: {
      fr: 'Gestion de projet Agile',
      en: 'Agile Project Management',
    },
    issuer: 'HP LIFE | HP Foundation',
    date: '2026-10-01',
    credentialId: '83752d89-8e7d-40fc-8175-3f98aa9afb52',
    imageUrl: '/certifications/hp-life-agile-project-management.jpg',
    altText: {
      fr: 'Certificat HP LIFE de Djibrila Ibrahim - Gestion de projet Agile',
      en: 'HP LIFE Certificate for Djibrila Ibrahim - Agile Project Management',
    },
    specifications: {
      fr: [
        'Définition et livraison d’un produit minimum viable (MVP)',
        'Développement itératif et incrémental en équipe',
        'Maîtrise des cadres Scrum et Kanban',
        'Pilotage produit et amélioration continue',
      ],
      en: [
        'Minimum Viable Product (MVP) definition and delivery',
        'Iterative and incremental team product development',
        'Scrum and Kanban framework analysis and application',
        'Product leadership and continuous improvement',
      ],
    },
  },
  {
    id: '03',
    title: {
      fr: "Planification stratégique à l'ère de l'IA",
      en: 'Strategic Planning in the AI Era',
    },
    issuer: 'HP LIFE | HP Foundation',
    date: '2026-10-01',
    credentialId: 'a621bb3e-6812-4cfb-b1da-f592b8fdc669',
    imageUrl: '/certifications/hp-life-strategic-planning-ai.jpg',
    altText: {
      fr: "Certificat HP LIFE de Djibrila Ibrahim - Planification stratégique à l'ère de l'IA",
      en: 'HP LIFE Certificate for Djibrila Ibrahim - Strategic Planning in the AI Era',
    },
    specifications: {
      fr: [
        'Optimisation de la prise de décision stratégique par l’IA',
        'Structuration et évaluation de modèles de plans stratégiques',
        'Exploitation des outils d’IA pour la pensée stratégique',
        'Alignement innovation technologique et objectifs métier',
      ],
      en: [
        'AI-assisted strategic decision optimization',
        'Structuring and evaluating strategic planning models',
        'Leveraging AI tools for strategic thinking',
        'Aligning technological innovation with business goals',
      ],
    },
  },
  {
    id: '04',
    title: {
      fr: 'JavaScript Algorithms & Data Structures V8',
      en: 'JavaScript Algorithms & Data Structures V8',
    },
    issuer: 'freeCodeCamp',
    imageUrl: '/certifications/cert4.png',
    altText: {
      fr: 'Certification freeCodeCamp de Djibrila Ibrahim - JavaScript Algorithms and Data Structures V8',
      en: 'freeCodeCamp Certification for Djibrila Ibrahim - JavaScript Algorithms and Data Structures V8',
    },
    specifications: {
      fr: [
        'Syntaxe moderne ES6+ et JavaScript asynchrone',
        'Programmation orientée objet (POO)',
        'Résolution algorithmique et structures de données',
        'Programmation fonctionnelle',
      ],
      en: [
        'ES6+ Syntax & Features',
        'Object-Oriented Programming (OOP)',
        'Algorithmic Problem Solving',
        'Functional Programming',
      ],
    },
  },
  {
    id: '05',
    title: {
      fr: 'Front-End Development Libraries V8',
      en: 'Front-End Development Libraries V8',
    },
    issuer: 'freeCodeCamp',
    imageUrl: '/certifications/cert3.png',
    altText: {
      fr: 'Certification freeCodeCamp de Djibrila Ibrahim - Front-End Development Libraries V8',
      en: 'freeCodeCamp Certification for Djibrila Ibrahim - Front-End Development Libraries V8',
    },
    specifications: {
      fr: [
        'Architecture de composants React',
        "Gestion d'état avec Redux",
        'Bootstrap et frameworks CSS',
        'Prétraitement Sass / SCSS',
      ],
      en: [
        'React Component Architecture',
        'State Management (Redux)',
        'Bootstrap & CSS Frameworks',
        'Sass/SCSS Preprocessing',
      ],
    },
  },
  {
    id: '06',
    title: {
      fr: 'Data Visualization V8',
      en: 'Data Visualization V8',
    },
    issuer: 'freeCodeCamp',
    imageUrl: '/certifications/cert2.png',
    altText: {
      fr: 'Certification freeCodeCamp de Djibrila Ibrahim - Data Visualization V8',
      en: 'freeCodeCamp Certification for Djibrila Ibrahim - Data Visualization V8',
    },
    specifications: {
      fr: [
        'Data binding D3.js et graphiques SVG',
        'Récupération et transformation de données JSON/API',
        'Échelles et axes dynamiques',
        'Infobulles et visualisations interactives',
      ],
      en: [
        'D3.js Data Binding & SVGs',
        'JSON/API Data Fetching',
        'Dynamic Scales & Axes',
        'Interactive Tooltips & Mappings',
      ],
    },
  },
  {
    id: '07',
    title: {
      fr: 'Legacy Responsive Web Design V8',
      en: 'Legacy Responsive Web Design V8',
    },
    issuer: 'freeCodeCamp',
    imageUrl: '/certifications/cert1.png',
    altText: {
      fr: 'Certification freeCodeCamp de Djibrila Ibrahim - Legacy Responsive Web Design V8',
      en: 'freeCodeCamp Certification for Djibrila Ibrahim - Legacy Responsive Web Design V8',
    },
    specifications: {
      fr: [
        'Architecture sémantique HTML5',
        'CSS3 Flexbox & CSS Grid',
        'Media queries et design adaptatif',
        'Accessibilité web (a11y)',
      ],
      en: [
        'HTML5 Semantic Architecture',
        'CSS3 Flexbox & CSS Grid',
        'Responsive Media Queries',
        'Web Accessibility (a11y)',
      ],
    },
  },
];

@Component({
  selector: 'app-certifications-list',
  standalone: true,
  imports: [],
  templateUrl: './certifications-list.html',
  styleUrl: './certifications-list.css',
})
export class CertificationsListComponent implements AfterViewInit, OnDestroy {
  isVisible = false;
  selectedCert: Certification | null = null;
  isDrawerOpen = false;

  readonly themeService = inject(ThemeService);
  readonly t = computed(() => TRANSLATIONS[this.themeService.lang()].certifications);
  readonly lang = computed(() => this.themeService.lang());
  readonly certifications = CERTIFICATIONS_DATA;

  private isBrowser: boolean;
  private observer: IntersectionObserver | null = null;
  private openRaf: number | null = null;
  private closeTimeout: ReturnType<typeof setTimeout> | null = null;

  constructor(
    private el: ElementRef<HTMLElement>,
    private renderer: Renderer2,
    private cdr: ChangeDetectorRef,
    @Inject(PLATFORM_ID) platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) {
      this.isVisible = true;
      return;
    }

    if ('IntersectionObserver' in window) {
      this.observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            this.isVisible = true;
            this.observer?.disconnect();
            this.cdr.detectChanges();
          }
        },
        { threshold: 0.1 }
      );
      this.observer.observe(this.el.nativeElement);
    } else {
      this.isVisible = true;
    }
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.selectedCert) {
      this.closeDetails();
    }
  }

  openDetails(cert: Certification): void {
    if (this.closeTimeout !== null) {
      clearTimeout(this.closeTimeout);
      this.closeTimeout = null;
    }
    if (this.openRaf !== null && this.isBrowser) {
      cancelAnimationFrame(this.openRaf);
      this.openRaf = null;
    }

    this.selectedCert = cert;
    this.cdr.detectChanges();

    if (this.isBrowser) {
      this.renderer.setStyle(document.body, 'overflow', 'hidden');
      this.openRaf = requestAnimationFrame(() => {
        this.openRaf = requestAnimationFrame(() => {
          this.isDrawerOpen = true;
          this.openRaf = null;
          this.cdr.detectChanges();
        });
      });
    } else {
      this.isDrawerOpen = true;
    }
  }

  closeDetails(): void {
    this.isDrawerOpen = false;

    if (this.isBrowser) {
      this.renderer.removeStyle(document.body, 'overflow');
    }

    if (this.openRaf !== null && this.isBrowser) {
      cancelAnimationFrame(this.openRaf);
      this.openRaf = null;
    }

    this.cdr.detectChanges();

    this.closeTimeout = setTimeout(() => {
      this.selectedCert = null;
      this.closeTimeout = null;
      this.cdr.detectChanges();
    }, 320);
  }

  ngOnDestroy(): void {
    if (this.isBrowser) {
      this.renderer.removeStyle(document.body, 'overflow');
      this.observer?.disconnect();
      if (this.openRaf !== null) cancelAnimationFrame(this.openRaf);
    }
    if (this.closeTimeout !== null) clearTimeout(this.closeTimeout);
  }
}
