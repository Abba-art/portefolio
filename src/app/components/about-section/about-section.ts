import {
  Component,
  ElementRef,
  AfterViewInit,
  OnDestroy,
  Inject,
  PLATFORM_ID,
  ChangeDetectorRef,
  NgZone,
  inject,
  computed,
} from '@angular/core';
import { isPlatformBrowser, DecimalPipe } from '@angular/common';
import { ButtonComponent } from '../ui/button/button';
import { SticksBackground } from '../sticks-background/sticks-background';
import { AuroraBackgroundComponent } from '../aurora-background/aurora-background';
import { ThemeService } from '../../services/theme.service';
import { TRANSLATIONS } from '../../i18n/translations';

@Component({
  selector: 'app-about-section',
  standalone: true,
  templateUrl: './about-section.html',
  styleUrl: './about-section.css',
  imports: [ButtonComponent, DecimalPipe, SticksBackground, AuroraBackgroundComponent],
})
export class AboutSectionComponent implements AfterViewInit, OnDestroy {
  // --- i18n ---
  private readonly themeService = inject(ThemeService);
  readonly t = computed(() => TRANSLATIONS[this.themeService.lang()].about);

  // --- État du composant ---
  isVisible = false;
  animatedYears = 0;
  private readonly targetYears = 4;
  private observer!: IntersectionObserver;
  private isBrowser: boolean;
  private animationTriggered = false;
  private counterTimeout: ReturnType<typeof setTimeout> | null = null;
  private counterInterval: ReturnType<typeof setInterval> | null = null;

  constructor(
    private el: ElementRef,
    @Inject(PLATFORM_ID) platformId: object,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone,
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngAfterViewInit(): void {
    if (this.isBrowser) {
      this.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !this.animationTriggered) {
              this.isVisible = true;
              this.animationTriggered = true;
              this.cdr.detectChanges();

              this.counterTimeout = setTimeout(() => {
                this.animateCounter();
              }, 600);
            }
          });
        },
        { threshold: 0.25 },
      );

      this.observer.observe(this.el.nativeElement);
    } else {
      this.isVisible = true;
      this.animatedYears = this.targetYears;
    }
  }

  private animateCounter(): void {
    this.ngZone.runOutsideAngular(() => {
      let current = 0;
      this.counterInterval = setInterval(() => {
        current += 1;
        this.ngZone.run(() => {
          this.animatedYears = current;
          this.cdr.detectChanges();
        });
        if (current >= this.targetYears && this.counterInterval !== null) {
          clearInterval(this.counterInterval);
          this.counterInterval = null;
        }
      }, 250);
    });
  }

  ngOnDestroy(): void {
    if (this.isBrowser && this.observer) {
      this.observer.disconnect();
    }
    if (this.counterTimeout !== null) {
      clearTimeout(this.counterTimeout);
      this.counterTimeout = null;
    }
    if (this.counterInterval !== null) {
      clearInterval(this.counterInterval);
      this.counterInterval = null;
    }
  }
}
