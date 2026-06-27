import {
  Component,
  ElementRef,
  AfterViewInit,
  OnDestroy,
  Inject,
  PLATFORM_ID,
  ChangeDetectorRef,
  inject,
  computed,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { AuroraBackgroundComponent } from '../aurora-background/aurora-background';
import { SticksBackground } from '../sticks-background/sticks-background';
import { ThemeService } from '../../services/theme.service';
import { TRANSLATIONS } from '../../i18n/translations';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [AuroraBackgroundComponent, SticksBackground],
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.css',
})
export class HeroSection implements AfterViewInit, OnDestroy {
  // --- Services ---
  private readonly themeService = inject(ThemeService);

  // --- i18n ---
  readonly t = computed(() => TRANSLATIONS[this.themeService.lang()].hero);

  /** Réactif : true = thème sombre → image dark */
  readonly isDark = computed(() => this.themeService.isDark());

  // --- Visibilité ---
  isVisible = false;
  private observer!: IntersectionObserver;
  private isBrowser: boolean;

  constructor(
    private el: ElementRef,
    @Inject(PLATFORM_ID) platformId: object,
    private cdr: ChangeDetectorRef,
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngAfterViewInit(): void {
    if (this.isBrowser) {
      this.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              this.isVisible = true;
              this.cdr.detectChanges();
            }
          });
        },
        { threshold: 0.2 },
      );
      this.observer.observe(this.el.nativeElement);
    } else {
      this.isVisible = true;
    }
  }

  ngOnDestroy(): void {
    if (this.isBrowser && this.observer) {
      this.observer.disconnect();
    }
  }
}
