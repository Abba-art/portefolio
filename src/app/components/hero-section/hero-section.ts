import { Component, ElementRef, AfterViewInit, OnDestroy, Inject, PLATFORM_ID, ChangeDetectorRef } from '@angular/core';
import { isPlatformBrowser } from '@angular/common'; // L'outil magique d'Angular pour le SSR
import { AuroraBackgroundComponent } from "../aurora-background/aurora-background";
import { SticksBackground } from "../sticks-background/sticks-background";

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [AuroraBackgroundComponent, SticksBackground],
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.css',
})
export class HeroSection implements AfterViewInit, OnDestroy {
  isVisible = false;
  private observer!: IntersectionObserver;
  private isBrowser: boolean;

  constructor(
    private el: ElementRef,
    @Inject(PLATFORM_ID) platformId: Object,
    // INJECTION DU ChangeDetectorRef
    private cdr: ChangeDetectorRef
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngAfterViewInit() {
    // On ne lance l'Observer QUE si on est dans le navigateur de l'utilisateur
    if (this.isBrowser) {
      this.observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            this.isVisible = true;
            // ON FORCE ANGULAR À METTRE À JOUR L'AFFICHAGE IMMÉDIATEMENT
            this.cdr.detectChanges();
          }
        });
      }, { threshold: 0.2 });

      this.observer.observe(this.el.nativeElement);
    } else {
      // Si on est sur le serveur (SSR), on dit que c'est visible par défaut
      // pour que le HTML soit généré correctement pour le SEO.
      this.isVisible = true;
    }
  }

  ngOnDestroy() {
    if (this.isBrowser && this.observer) {
      this.observer.disconnect();
    }
  }
}
