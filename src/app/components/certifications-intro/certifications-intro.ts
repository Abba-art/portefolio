import { Component, ElementRef, ViewChild, AfterViewInit, OnDestroy, Inject, PLATFORM_ID, NgZone } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { AuroraBackgroundComponent } from '../aurora-background/aurora-background';

@Component({
  selector: 'app-certifications-intro',
  standalone: true,
  templateUrl: './certifications-intro.html',
  styleUrl: './certifications-intro.css',
  imports: [AuroraBackgroundComponent]
})
export class CertificationsIntroComponent implements AfterViewInit, OnDestroy {
  @ViewChild('scrollContainer') scrollContainer!: ElementRef<HTMLElement>;
  @ViewChild('zoomWrapper') zoomWrapper!: ElementRef<HTMLElement>;
  @ViewChild('transitionOverlay') transitionOverlay!: ElementRef<HTMLElement>;

  private isBrowser: boolean;
  private rafId: number | null = null;
  private initTimeout: ReturnType<typeof setTimeout> | null = null;

  private targetProgress = 0;
  private currentProgress = 0;
  private isMobile = false;

  constructor(
    @Inject(PLATFORM_ID) platformId: Object,
    private ngZone: NgZone
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  private readonly onResize = (): void => {
    this.isMobile = window.innerWidth <= 768;
  };

  private readonly onScroll = (): void => {
    if (!this.scrollContainer) return;
    const rect = this.scrollContainer.nativeElement.getBoundingClientRect();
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

    if (this.zoomWrapper) {
      const wrapperEl = this.zoomWrapper.nativeElement;
      const easeProgress = Math.pow(this.currentProgress, 5);
      const maxScale = this.isMobile ? 800 : 250;
      const scale = 1 + easeProgress * maxScale;

      wrapperEl.style.transform = `scale(${scale}) translateZ(0)`;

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

    if (Math.abs(this.targetProgress - this.currentProgress) > 0.0005) {
      this.rafId = requestAnimationFrame(this.renderLoop);
    } else {
      this.rafId = null;
    }
  };

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;

    this.onResize();

    this.ngZone.runOutsideAngular(() => {
      window.addEventListener('resize', this.onResize, { passive: true });
      window.addEventListener('scroll', this.onScroll, { passive: true });
      this.initTimeout = setTimeout(this.onScroll, 50);
    });
  }

  ngOnDestroy(): void {
    if (!this.isBrowser) return;
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('scroll', this.onScroll);
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.initTimeout !== null) {
      clearTimeout(this.initTimeout);
      this.initTimeout = null;
    }
  }
}
