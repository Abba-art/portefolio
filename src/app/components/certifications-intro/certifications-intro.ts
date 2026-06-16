import { Component, ElementRef, ViewChild, AfterViewInit, OnDestroy, Inject, PLATFORM_ID, NgZone } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { AuroraBackgroundComponent } from "../aurora-background/aurora-background";

@Component({
  selector: 'app-certifications-intro',
  standalone: true,
  templateUrl: './certifications-intro.html',
  styleUrl: './certifications-intro.css',
  imports: [AuroraBackgroundComponent]
})
export class CertificationsIntroComponent implements AfterViewInit, OnDestroy {
  @ViewChild('scrollContainer') scrollContainer!: ElementRef;
  @ViewChild('zoomWrapper') zoomWrapper!: ElementRef;
  @ViewChild('transitionOverlay') transitionOverlay!: ElementRef;

  private isBrowser: boolean;
  private scrollListener!: () => void;
  private rafId!: number;

  private targetProgress = 0;
  private currentProgress = 0;
  private isMobile = false;

  constructor(
    @Inject(PLATFORM_ID) platformId: Object,
    private ngZone: NgZone
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngAfterViewInit() {
    if (!this.isBrowser) return;

    this.isMobile = window.innerWidth <= 768;
    window.addEventListener('resize', () => {
      this.isMobile = window.innerWidth <= 768;
    }, { passive: true });

    this.ngZone.runOutsideAngular(() => {
      this.scrollListener = () => {
        if (!this.scrollContainer) return;
        const rect = this.scrollContainer.nativeElement.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        // Progression de 0 à 1 dans le conteneur de 300vh.
        // C'est ça qui "bloque" visuellement la descente tant que les 300vh ne sont pas scrollés !
        let p = -rect.top / (rect.height - windowHeight);
        this.targetProgress = Math.max(0, Math.min(1, p));
      };

      window.addEventListener('scroll', this.scrollListener, { passive: true });

      const renderLoop = () => {
        // Interpolation fluide (LERP)
        this.currentProgress += (this.targetProgress - this.currentProgress) * 0.08;

        if (this.zoomWrapper) {
          const wrapperEl = this.zoomWrapper.nativeElement;

          // Courbe d'accélération
          const easeProgress = Math.pow(this.currentProgress, 5);

          // BOOSTER MOBILE : Sur téléphone, le SVG est petit, on doit zoomer à x800 pour traverser le I !
          const maxScale = this.isMobile ? 800 : 250;
          const scale = 1 + (easeProgress * maxScale);

          // translateZ(0) force la carte graphique = Zéro grattage
          wrapperEl.style.transform = `scale(${scale}) translateZ(0)`;

          // Gestion du voile orange final
          if (this.transitionOverlay) {
            const overlay = this.transitionOverlay.nativeElement;
            if (this.currentProgress > 0.8) {
              const opacity = (this.currentProgress - 0.8) / 0.2;
              overlay.style.opacity = Math.max(0, Math.min(1, opacity)).toString();
            } else {
              overlay.style.opacity = '0';
            }
          }
        }
        this.rafId = requestAnimationFrame(renderLoop);
      };

      this.rafId = requestAnimationFrame(renderLoop);
      setTimeout(this.scrollListener, 50);
    });
  }

  ngOnDestroy() {
    if (this.isBrowser) {
      window.removeEventListener('scroll', this.scrollListener);
      cancelAnimationFrame(this.rafId);
    }
  }
}
