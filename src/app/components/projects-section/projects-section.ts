import {
  Component,
  ElementRef,
  ViewChild,
  ViewChildren,
  QueryList,
  AfterViewInit,
  OnDestroy,
  Inject,
  PLATFORM_ID,
  NgZone,
  signal,
  computed,
  inject,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { AuroraBackgroundComponent } from '../aurora-background/aurora-background';
import { ThemeService } from '../../services/theme.service';
import { TRANSLATIONS } from '../../i18n/translations';

/** Données statiques d'un projet */
export interface Project {
  index: string;
  title: string;
  previewImage: string;
  previewAlt: string;
  private?: boolean;
  techs: { src: string; alt: string }[];
  links?: { github?: string; live?: string };
}

const PROJECTS_DATA: Project[] = [
  {
    index: '01',
    title: 'SFR-LOOP',
    private: true,
    previewImage: '/projects/sfr-loop.jpg',
    previewAlt: 'Aperçu interface ERP horizontal SFR-LOOP pour recyclage plastique',
    techs: [
      { src: 'https://cdn.simpleicons.org/angular', alt: 'Angular' },
      { src: 'https://cdn.simpleicons.org/nestjs', alt: 'NestJS' },
      { src: 'https://cdn.simpleicons.org/postgresql', alt: 'PostgreSQL' },
      { src: 'https://cdn.simpleicons.org/docker', alt: 'Docker' },
    ],
  },
  {
    index: '02',
    title: 'WESTSON GROUP SA',
    previewImage: '/projects/westson-group.png',
    previewAlt: 'Aperçu plateforme corporate Westson Group SA',
    techs: [
      { src: 'https://cdn.simpleicons.org/angular', alt: 'Angular' },
      { src: 'https://cdn.simpleicons.org/typescript', alt: 'TypeScript' },
      { src: 'https://cdn.simpleicons.org/tailwindcss', alt: 'Tailwind CSS' },
    ],
    links: { live: 'https://westsongroup-sa.com/' }
  },
  {
    index: '03',
    title: 'WESTSON BTP-IMMO',
    previewImage: '/projects/westson-btp-immo.png',
    previewAlt: 'Aperçu plateforme web Westson BTP-Immo Ltd',
    techs: [
      { src: 'https://cdn.simpleicons.org/angular', alt: 'Angular' },
      { src: 'https://cdn.simpleicons.org/typescript', alt: 'TypeScript' },
      { src: 'https://cdn.simpleicons.org/tailwindcss', alt: 'Tailwind CSS' },
    ],
    links: { live: 'https://westson-btp-immo-ltd.westsongroup-sa.com/' }
  },
  {
    index: '04',
    title: 'CLAUDIA SIMS DESIGN',
    previewImage: '/projects/claudia-sims-design.png',
    previewAlt: 'Aperçu site éditorial Claudia Sims Design',
    techs: [
      { src: 'https://cdn.simpleicons.org/nextdotjs', alt: 'Next.js' },
      { src: 'https://cdn.simpleicons.org/react', alt: 'React' },
      { src: 'https://cdn.simpleicons.org/tailwindcss', alt: 'Tailwind CSS' },
    ],
    links: { live: 'https://claudiasimsdesign.com/' }
  },
  {
    index: '05',
    title: 'CHAT & CALL MICROSERVICE',
    private: true,
    previewImage: '/projects/chat-call-microservice.jpg',
    previewAlt: 'Architecture visuelle du microservice Chat & Call VoIP WebSockets',
    techs: [
      { src: 'https://cdn.simpleicons.org/nestjs', alt: 'NestJS' },
      { src: 'https://cdn.simpleicons.org/socketdotio', alt: 'WebSockets' },
      { src: 'https://cdn.simpleicons.org/webrtc', alt: 'WebRTC' },
      { src: 'https://cdn.simpleicons.org/redis', alt: 'Redis' },
    ],
  },
  {
    index: '06',
    title: 'BIG DATA CENTER ACADEMY',
    previewImage: '/projects/big-data-center-academy.png',
    previewAlt: 'Aperçu plateforme Big Data Center Academy',
    techs: [
      { src: 'https://cdn.simpleicons.org/angular', alt: 'Angular' },
      { src: 'https://cdn.simpleicons.org/nodedotjs', alt: 'Node.js' },
      { src: 'https://cdn.simpleicons.org/postgresql', alt: 'PostgreSQL' },
    ],
    links: { live: 'https://groupe-bigdatacenter.com/academy' }
  },
  {
    index: '07',
    title: 'ZEMO MOBILITY',
    previewImage: '/projects/zemo-mobility.jpg',
    previewAlt: 'Aperçu plateforme de mobilité urbaine ZEMO Mobility',
    techs: [
      { src: 'https://cdn.simpleicons.org/react', alt: 'React' },
      { src: 'https://cdn.simpleicons.org/nextdotjs', alt: 'Next.js' },
      { src: 'https://cdn.simpleicons.org/nestjs', alt: 'NestJS' },
      { src: 'https://cdn.simpleicons.org/postgresql', alt: 'PostgreSQL' },
    ],
    links: { github: 'https://github.com/Abba-art' }
  },
  {
    index: '08',
    title: 'N8N AI & AUTOMATIONS',
    previewImage: '/projects/n8n-ai-automations.jpg',
    previewAlt: 'Aperçu workflows d’automatisation n8n et IA',
    techs: [
      { src: 'https://cdn.simpleicons.org/n8n', alt: 'n8n' },
      { src: 'https://cdn.simpleicons.org/openai', alt: 'OpenAI' },
      { src: 'https://cdn.simpleicons.org/puppeteer', alt: 'Puppeteer' },
      { src: 'https://cdn.simpleicons.org/docker', alt: 'Docker' },
    ],
    links: { live: 'https://story-pulsep-lmgv9b5rg-abba-ibrahims-projects.vercel.app', github: 'https://github.com/Abba-art' }
  },
];

@Component({
  selector: 'app-projects-section',
  standalone: true,
  imports: [AuroraBackgroundComponent],
  templateUrl: './projects-section.html',
  styleUrl: './projects-section.css',
})
export class ProjectsSectionComponent implements AfterViewInit, OnDestroy {
  @ViewChild('scrollWrapper') scrollWrapper!: ElementRef<HTMLElement>;
  @ViewChildren('projectCard') cards!: QueryList<ElementRef<HTMLElement>>;

  private readonly themeService = inject(ThemeService);

  /** Données des projets */
  readonly projects = PROJECTS_DATA;
  readonly totalProjectsLabel = String(PROJECTS_DATA.length).padStart(2, '0');

  /** Traductions réactives */
  readonly t = computed(() => TRANSLATIONS[this.themeService.lang()].projects);

  /** Index du projet sélectionné (null = aucun) */
  readonly selectedIndex = signal<number | null>(null);

  /** Animation de sortie en cours */
  isAnimatingOut = false;

  private isBrowser: boolean;
  private isMobile = false;

  private targetProgress = 0;
  private currentProgress = 0;
  private rafId: number | null = null;
  private initTimeout: ReturnType<typeof setTimeout> | null = null;
  private closeTimeout: ReturnType<typeof setTimeout> | null = null;

  /** Position mémorisée de la carte cliquée pour l'animation FLIP */
  selectedCardRect: DOMRect | null = null;

  constructor(
    @Inject(PLATFORM_ID) platformId: Object,
    private ngZone: NgZone,
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  private readonly onResize = (): void => {
    this.checkResponsive();
    this.updateCardPositions();
  };

  private readonly onScroll = (): void => {
    if (!this.scrollWrapper) return;
    const rect = this.scrollWrapper.nativeElement.getBoundingClientRect();
    const scrollable = Math.max(1, rect.height - window.innerHeight);
    const p = -rect.top / scrollable;
    this.targetProgress = Math.max(0, Math.min(1, p));
    this.scheduleRender();
  };

  private scheduleRender(): void {
    if (this.rafId !== null) return;
    this.rafId = requestAnimationFrame(this.renderLoop);
  }

  private readonly renderLoop = (): void => {
    const diff = this.targetProgress - this.currentProgress;
    this.currentProgress += diff * 0.1;

    if (Math.abs(diff) < 0.0005) {
      this.currentProgress = this.targetProgress;
    }

    if (this.cards && this.selectedIndex() === null) {
      this.updateCardPositions();
    }

    if (Math.abs(this.targetProgress - this.currentProgress) > 0.0005) {
      this.rafId = requestAnimationFrame(this.renderLoop);
    } else {
      this.rafId = null;
    }
  };

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;

    this.checkResponsive();
    this.updateCardPositions();

    this.ngZone.runOutsideAngular(() => {
      window.addEventListener('resize', this.onResize, { passive: true });
      window.addEventListener('scroll', this.onScroll, { passive: true });
      this.initTimeout = setTimeout(this.onScroll, 50);
    });
  }

  /** Met à jour les positions des cartes selon le progrès de scroll */
  private updateCardPositions(): void {
    if (!this.cards) return;
    const cardElements = this.cards.toArray();
    const totalCards = Math.max(1, cardElements.length);

    cardElements.forEach((cardRef, index) => {
      const card = cardRef.nativeElement;
      const innerText = card.querySelector('.project-info') as HTMLElement | null;

      const startProgress = index * (0.7 / totalCards);
      const endProgress = startProgress + 0.3;

      let p = (this.currentProgress - startProgress) / (endProgress - startProgress);
      p = Math.max(0, Math.min(1, p));

      const easeOut = 1 - Math.pow(1 - p, 4);

      const startX = 120;
      const startY = 120;

      const stepX = this.isMobile ? 1.5 : 2.5;
      const stepY = this.isMobile ? 2 : 3.5;

      const endX = (this.isMobile ? 2 : 10) + index * stepX;
      const endY = (this.isMobile ? 5 : 10) + index * stepY;

      const currentX = startX + (endX - startX) * easeOut;
      const currentY = startY + (endY - startY) * easeOut;

      card.style.transform = `translate3d(${currentX}vw, ${currentY}vh, 0)`;
      card.style.opacity = p > 0.01 ? '1' : '0';
      card.style.zIndex = String(index);

      if (innerText) {
        const innerY = (1 - easeOut) * 40;
        innerText.style.transform = `translate3d(0, ${innerY}px, 0)`;
      }
    });
  }

  /** Ouvre le détail d'un projet (clic souris) */
  openProject(index: number, event: MouseEvent): void {
    if (!this.isBrowser) return;

    const cardEl = (event.currentTarget as HTMLElement).closest('.project-card');
    if (cardEl) {
      this.selectedCardRect = cardEl.getBoundingClientRect();
    }

    this.ngZone.run(() => {
      if (this.closeTimeout !== null) {
        clearTimeout(this.closeTimeout);
        this.closeTimeout = null;
      }
      this.isAnimatingOut = false;
      this.selectedIndex.set(index);
    });
  }

  /** Ouvre le détail d'un projet (navigation clavier) */
  openProjectByKey(index: number): void {
    if (!this.isBrowser) return;
    this.ngZone.run(() => {
      if (this.closeTimeout !== null) {
        clearTimeout(this.closeTimeout);
        this.closeTimeout = null;
      }
      this.isAnimatingOut = false;
      this.selectedIndex.set(index);
    });
  }

  /** Ferme le panel de détail */
  closeProject(event?: MouseEvent): void {
    if (event) event.stopPropagation();
    if (this.isAnimatingOut || this.selectedIndex() === null) return;

    this.ngZone.run(() => {
      this.isAnimatingOut = true;
      this.closeTimeout = setTimeout(() => {
        this.selectedIndex.set(null);
        this.isAnimatingOut = false;
        this.selectedCardRect = null;
        this.closeTimeout = null;
      }, 450);
    });
  }

  /** Ferme si l'overlay (fond) est cliqué */
  onOverlayClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('project-overlay')) {
      this.closeProject();
    }
  }

  private checkResponsive(): void {
    this.isMobile = window.innerWidth <= 1024;
  }

  ngOnDestroy(): void {
    if (!this.isBrowser) return;
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('resize', this.onResize);
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.initTimeout !== null) {
      clearTimeout(this.initTimeout);
      this.initTimeout = null;
    }
    if (this.closeTimeout !== null) {
      clearTimeout(this.closeTimeout);
      this.closeTimeout = null;
    }
  }
}
