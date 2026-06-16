import { Component, ElementRef, ViewChild, ViewChildren, QueryList, AfterViewInit, OnDestroy, Inject, PLATFORM_ID, NgZone } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { AuroraBackgroundComponent } from "../aurora-background/aurora-background";

@Component({
  selector: 'app-projects-section',
  standalone: true,
  imports: [AuroraBackgroundComponent],
  templateUrl: './projects-section.html',
  styleUrl: './projects-section.css' // Pense à bien changer l'extension en .scss si besoin
})
export class ProjectsSectionComponent implements AfterViewInit, OnDestroy {
  @ViewChild('scrollWrapper') scrollWrapper!: ElementRef;
  @ViewChildren('projectCard') cards!: QueryList<ElementRef>;

  private isBrowser: boolean;
  private scrollListener!: () => void;
  private resizeListener!: () => void;
  private isMobile = false;

  private targetProgress = 0;
  private currentProgress = 0;
  private rafId!: number;

  constructor(
    @Inject(PLATFORM_ID) platformId: Object,
    private ngZone: NgZone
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
          let p = -rect.top / (rect.height - windowHeight);
          this.targetProgress = Math.max(0, Math.min(1, p));
        };
        window.addEventListener('scroll', this.scrollListener, { passive: true });

        const renderLoop = () => {
          this.currentProgress += (this.targetProgress - this.currentProgress) * 0.08;

          if (this.cards) {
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

              // Point de départ (Bas droite)
              const startX = 120;
              const startY = 120;

              // Point d'arrivée (Empilement ultra-compact pour ne pas déborder)
              const stepX = this.isMobile ? 1.5 : 2.5;
              const stepY = this.isMobile ? 2 : 3.5;

              const endX = (this.isMobile ? 2 : 10) + (index * stepX);
              const endY = (this.isMobile ? 5 : 10) + (index * stepY);

              const currentX = startX + (endX - startX) * easeOut;
              const currentY = startY + (endY - startY) * easeOut;

              card.style.transform = `translate3d(${currentX}vw, ${currentY}vh, 0)`;
              card.style.opacity = p > 0.01 ? 1 : 0;
              card.style.zIndex = index;

              // Parallaxe interne sur le texte
              if (innerText) {
                const innerY = (1 - easeOut) * 40;
                innerText.style.transform = `translate3d(0, ${innerY}px, 0)`;
              }
            });
          }
          this.rafId = requestAnimationFrame(renderLoop);
        };

        this.rafId = requestAnimationFrame(renderLoop);
        setTimeout(this.scrollListener, 50);
      });
    }
  }

  private checkResponsive() {
    this.isMobile = window.innerWidth <= 1024;
  }

  ngOnDestroy() {
    if (this.isBrowser) {
      if (this.scrollListener) window.removeEventListener('scroll', this.scrollListener);
      if (this.resizeListener) window.removeEventListener('resize', this.resizeListener);
      if (this.rafId) cancelAnimationFrame(this.rafId);
    }
  }
}
