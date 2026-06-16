import { Component, ElementRef, AfterViewInit, OnDestroy, Inject, PLATFORM_ID, ChangeDetectorRef, NgZone } from '@angular/core';
import { isPlatformBrowser, DecimalPipe } from '@angular/common'; // DecimalPipe est indispensable pour le format 'number' !
import { ButtonComponent } from "../ui/button/button";
import { SticksBackground } from "../sticks-background/sticks-background";
import { AuroraBackgroundComponent } from "../aurora-background/aurora-background";

@Component({
  selector: 'app-about-section',
  standalone: true,
  templateUrl: './about-section.html',
  styleUrl: './about-section.css',
  // ON IMPORTE TOUT ICI
  imports: [ButtonComponent, DecimalPipe, SticksBackground, AuroraBackgroundComponent]
})
export class AboutSectionComponent implements AfterViewInit, OnDestroy {
  isVisible = false;
  animatedYears = 0;
  private readonly targetYears = 4;
  private observer!: IntersectionObserver;
  private isBrowser: boolean;
  private animationTriggered = false;

  constructor(
    private el: ElementRef,
    @Inject(PLATFORM_ID) platformId: Object,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone // Permet de gérer les animations sans bloquer Angular
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngAfterViewInit() {
    if (this.isBrowser) {
      this.observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !this.animationTriggered) {
            this.isVisible = true;
            this.animationTriggered = true;
            this.cdr.detectChanges();

            // Le grain de sel Senior : On attend 600ms (le temps que le badge apparaisse en CSS)
            // avant de commencer à compter les années !
            setTimeout(() => {
              this.animateCounter();
            }, 600);
          }
        });
      }, { threshold: 0.25 }); // 25% de la section visible pour déclencher

      this.observer.observe(this.el.nativeElement);
    } else {
      this.isVisible = true;
      this.animatedYears = this.targetYears;
    }
  }

  private animateCounter() {
    // On sort de la zone Angular pour des performances d'animation à 60 FPS
    this.ngZone.runOutsideAngular(() => {
      let current = 0;
      const interval = setInterval(() => {
        current += 1;

        // On rerentre dans Angular juste pour mettre à jour le chiffre à l'écran
        this.ngZone.run(() => {
          this.animatedYears = current;
          this.cdr.detectChanges();
        });

        if (current >= this.targetYears) {
          clearInterval(interval);
        }
      }, 250); // Un chiffre tous les quarts de seconde, c'est très satisfaisant
    });
  }

  ngOnDestroy() {
    if (this.isBrowser && this.observer) {
      this.observer.disconnect();
    }
  }
}
