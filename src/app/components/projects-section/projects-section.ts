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
  techs: { src: string; alt: string }[];
  links?: { github?: string; live?: string };
}

const PROJECTS_DATA: Project[] = [
  {
    index: '01',
    title: 'ZEMO MOBILITY',
    techs: [
      { src: 'https://cdn.simpleicons.org/react', alt: 'React' },
      { src: 'https://cdn.simpleicons.org/nextdotjs', alt: 'Next.js' },
      { src: 'https://cdn.simpleicons.org/nestjs', alt: 'NestJS' },
      { src: 'https://cdn.simpleicons.org/postgresql', alt: 'PostgreSQL' },
    ],
    links: { github: 'https://github.com/Abba-art' }
  },
  {
    index: '02',
    title: 'N8N AI WORKFLOWS',
    techs: [
      { src: 'https://cdn.simpleicons.org/n8n', alt: 'n8n' },
      { src: 'https://cdn.simpleicons.org/openai', alt: 'OpenAI' },
      { src: 'https://cdn.simpleicons.org/docker', alt: 'Docker' },
    ],
    links: { live: 'https://story-pulsep-lmgv9b5rg-abba-ibrahims-projects.vercel.app', github: 'https://github.com/Abba-art' }
  },
  {
    index: '03',
    title: 'ADC ACADEMIC',
    techs: [
      { src: 'https://cdn.simpleicons.org/angular', alt: 'Angular' },
      { src: 'https://cdn.simpleicons.org/typescript', alt: 'TypeScript' },
      { src: 'https://cdn.simpleicons.org/tailwindcss', alt: 'Tailwind' },
    ],
    links: { live: 'https://adc-back-a0nlecv44-abba-ibrahims-projects.vercel.app', github: 'https://github.com/Abba-art' }
  },
  {
    index: '04',
    title: 'FIN-AI TRACKER',
    techs: [
      { src: 'https://cdn.simpleicons.org/react', alt: 'React' },
      { src: 'https://cdn.simpleicons.org/adonisjs', alt: 'AdonisJS' },
      { src: 'https://cdn.simpleicons.org/prisma', alt: 'Prisma' },
    ],
    links: { github: 'https://github.com/Abba-art' }
  },
  {
    index: '05',
    title: 'AUTO-POSTER BOT',
    techs: [
      { src: 'https://cdn.simpleicons.org/nodedotjs', alt: 'Node.js' },
      { src: 'https://cdn.simpleicons.org/puppeteer', alt: 'Puppeteer' },
      { src: 'https://cdn.simpleicons.org/hono', alt: 'Hono' },
    ],
    links: { github: 'https://github.com/Abba-art' }
  },
  {
    index: '06',
    title: 'K8S CLUSTER',
    techs: [
      { src: 'https://cdn.simpleicons.org/kubernetes', alt: 'Kubernetes' },
      { src: 'https://cdn.simpleicons.org/docker', alt: 'Docker' },
      { src: 'https://cdn.simpleicons.org/redis', alt: 'Redis' },
    ],
    links: { github: 'https://github.com/Abba-art' }
  },
  {
    index: '07',
    title: 'E-COM CORE',
    techs: [
      { src: 'https://cdn.simpleicons.org/nestjs', alt: 'NestJS' },
      { src: 'https://cdn.simpleicons.org/prisma', alt: 'Prisma' },
      { src: 'https://cdn.simpleicons.org/postgresql', alt: 'PostgreSQL' },
    ],
    links: { github: 'https://github.com/Abba-art' }
  },
  {
    index: '08',
    title: 'INTERACTIVE ENGINE',
    techs: [
      { src: 'https://cdn.simpleicons.org/angular', alt: 'Angular' },
      { src: 'https://cdn.simpleicons.org/css3', alt: 'CSS' },
      { src: 'https://cdn.simpleicons.org/typescript', alt: 'TypeScript' },
    ],
    links: { github: 'https://github.com/Abba-art' }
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
  @ViewChild('scrollWrapper') scrollWrapper!: ElementRef;
  @ViewChildren('projectCard') cards!: QueryList<ElementRef>;

  private readonly themeService = inject(ThemeService);

  /** Données des projets */
  readonly projects = PROJECTS_DATA;

  /** Traductions réactives */
  readonly t = computed(() => TRANSLATIONS[this.themeService.lang()].projects);

  /** Index du projet sélectionné (null = aucun) */
  readonly selectedIndex = signal<number | null>(null);

  /** Animation de sortie en cours */
  isAnimatingOut = false;

  private isBrowser: boolean;
  private scrollListener!: () => void;
  private resizeListener!: () => void;
  private isMobile = false;

  private targetProgress = 0;
  private currentProgress = 0;
  private rafId!: number;

  /** Position mémorisée de la carte cliquée pour l'animation FLIP */
  selectedCardRect: DOMRect | null = null;

  constructor(
    @Inject(PLATFORM_ID) platformId: Object,
    private ngZone: NgZone,
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngAfterViewInit() {
    if (this.isBrowser) {
      this.checkResponsive();

      this.ngZone.runOutsideAngular(() => {
        this.resizeListener = () => this.checkResponsive();
        window.addEventListener('resize', this.resizeListener);

        this.scrollListener = () => {
          if (!this.scrollWrapper) return;
          const rect = this.scrollWrapper.nativeElement.getBoundingClientRect();
          const windowHeight = window.innerHeight;
          const p = -rect.top / (rect.height - windowHeight);
          this.targetProgress = Math.max(0, Math.min(1, p));
        };
        window.addEventListener('scroll', this.scrollListener, { passive: true });

        const renderLoop = () => {
          this.currentProgress += (this.targetProgress - this.currentProgress) * 0.08;

          if (this.cards && this.selectedIndex() === null) {
            this.updateCardPositions();
          }

          this.rafId = requestAnimationFrame(renderLoop);
        };

        this.rafId = requestAnimationFrame(renderLoop);
        setTimeout(this.scrollListener, 50);
      });
    }
  }

  /** Met à jour les positions des cartes selon le progrès de scroll */
  private updateCardPositions(): void {
    const cardElements = this.cards.toArray();
    const totalCards = cardElements.length;

    cardElements.forEach((cardRef, index) => {
      const card = cardRef.nativeElement;
      const innerText = card.querySelector('.project-info');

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

    // Mémorise la position de la carte cliquée
    const cardEl = (event.currentTarget as HTMLElement).closest('.project-card');
    if (cardEl) {
      this.selectedCardRect = cardEl.getBoundingClientRect();
    }

    this.ngZone.run(() => {
      this.selectedIndex.set(index);
    });
  }

  /** Ouvre le détail d'un projet (navigation clavier) */
  openProjectByKey(index: number): void {
    if (!this.isBrowser) return;
    this.ngZone.run(() => {
      this.selectedIndex.set(index);
    });
  }

  /** Ferme le panel de détail */
  closeProject(event?: MouseEvent): void {
    if (event) event.stopPropagation();
    this.ngZone.run(() => {
      this.isAnimatingOut = true;
      // Laisse l'animation CSS jouer avant de retirer du DOM
      setTimeout(() => {
        this.selectedIndex.set(null);
        this.isAnimatingOut = false;
        this.selectedCardRect = null;
      }, 500);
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
    if (this.isBrowser) {
      if (this.scrollListener) window.removeEventListener('scroll', this.scrollListener);
      if (this.resizeListener) window.removeEventListener('resize', this.resizeListener);
      if (this.rafId) cancelAnimationFrame(this.rafId);
    }
  }
}
