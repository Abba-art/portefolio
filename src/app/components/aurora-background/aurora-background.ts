import { Component, ElementRef, ViewChild, AfterViewInit, OnDestroy, Inject, PLATFORM_ID, NgZone } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

interface Meteor {
  x: number;
  y: number;
  length: number;
  speed: number;
  color: string;
  opacity: number;
}

@Component({
  selector: 'app-aurora-background',
  standalone: true,
  templateUrl: './aurora-background.html',
  styleUrls: ['./aurora-background.css']
})
export class AuroraBackgroundComponent implements AfterViewInit, OnDestroy {
  @ViewChild('meteorCanvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;

  private ctx: CanvasRenderingContext2D | null = null;
  private meteors: Meteor[] = [];
  private animationFrameId: number | null = null;
  private observer: IntersectionObserver | null = null;
  private isVisibleInViewport = false;
  private isBrowser: boolean;
  private width = 0;
  private height = 0;
  private readonly colors = ['#ff5e00', '#ff00ea', '#ff8c42', '#d500ff'];

  constructor(
    @Inject(PLATFORM_ID) platformId: Object,
    private ngZone: NgZone,
    private el: ElementRef<HTMLElement>
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    this.initCanvas();
    this.createMeteors();

    window.addEventListener('resize', this.onResize, { passive: true });

    // Only run the RAF loop while this section is actually visible on screen.
    // Prevents 5 full-screen canvases from burning GPU/CPU simultaneously.
    this.ngZone.runOutsideAngular(() => {
      if ('IntersectionObserver' in window) {
        this.observer = new IntersectionObserver(
          (entries) => {
            const entry = entries[0];
            this.isVisibleInViewport = Boolean(entry?.isIntersecting);
            if (this.isVisibleInViewport) {
              this.startAnimation();
            } else {
              this.stopAnimation();
            }
          },
          { rootMargin: '100px 0px' }
        );
        this.observer.observe(this.el.nativeElement);
      } else {
        this.isVisibleInViewport = true;
        this.startAnimation();
      }
    });
  }

  private initCanvas(): void {
    const canvas = this.canvasRef.nativeElement;
    this.ctx = canvas.getContext('2d');
    this.onResize();
  }

  private onResize = (): void => {
    if (!this.canvasRef) return;
    const canvas = this.canvasRef.nativeElement;
    const rect = this.el.nativeElement.getBoundingClientRect();
    this.width = Math.max(1, rect.width || window.innerWidth);
    this.height = Math.max(1, rect.height || window.innerHeight);
    canvas.width = this.width;
    canvas.height = this.height;
  };

  private createMeteors(): void {
    const meteorCount = window.innerWidth <= 768 ? 8 : 12;
    this.meteors = Array.from({ length: meteorCount }, () => this.generateMeteor());
  }

  private generateMeteor(): Meteor {
    return {
      x: Math.random() * this.width * 1.5 - this.width * 0.5,
      y: Math.random() * this.height * 1.5 - this.height * 0.5,
      length: Math.random() * 80 + 40,
      speed: Math.random() * 2 + 1,
      color: this.colors[Math.floor(Math.random() * this.colors.length)],
      opacity: Math.random() * 0.7 + 0.25
    };
  }

  private startAnimation(): void {
    if (this.animationFrameId !== null) return;
    this.animationFrameId = requestAnimationFrame(this.animate);
  }

  private stopAnimation(): void {
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
  }

  private animate = (): void => {
    if (!this.ctx || !this.isVisibleInViewport) {
      this.animationFrameId = null;
      return;
    }

    this.ctx.clearRect(0, 0, this.width, this.height);

    const angle = Math.PI / 4;
    const cosAngle = Math.cos(angle);
    const sinAngle = Math.sin(angle);

    this.ctx.lineWidth = 2;

    for (let i = 0; i < this.meteors.length; i++) {
      const m = this.meteors[i];

      m.x += m.speed * cosAngle;
      m.y += m.speed * sinAngle;

      const tailX = m.x - m.length * cosAngle;
      const tailY = m.y - m.length * sinAngle;

      const gradient = this.ctx.createLinearGradient(m.x, m.y, tailX, tailY);
      gradient.addColorStop(0, m.color);
      gradient.addColorStop(1, 'transparent');

      this.ctx.beginPath();
      this.ctx.moveTo(tailX, tailY);
      this.ctx.lineTo(m.x, m.y);
      this.ctx.strokeStyle = gradient;
      this.ctx.globalAlpha = m.opacity;
      this.ctx.stroke();

      if (m.x > this.width + 100 || m.y > this.height + 100) {
        m.x = Math.random() * this.width - 150;
        m.y = -80;
      }
    }

    this.animationFrameId = requestAnimationFrame(this.animate);
  };

  ngOnDestroy(): void {
    if (this.isBrowser) {
      window.removeEventListener('resize', this.onResize);
      this.stopAnimation();
      this.observer?.disconnect();
    }
  }
}
