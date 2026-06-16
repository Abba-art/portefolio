import { Component, ElementRef, ViewChild, AfterViewInit, OnDestroy, Inject, PLATFORM_ID, NgZone } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-aurora-background',
  templateUrl: './aurora-background.html',
  styleUrls: ['./aurora-background.css']
})
export class AuroraBackgroundComponent implements AfterViewInit, OnDestroy {
  @ViewChild('meteorCanvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;

  private ctx: CanvasRenderingContext2D | null = null;
  private meteors: any[] = [];
  private animationFrameId: number = 0;
  private isBrowser: boolean;
  private width: number = 0;
  private height: number = 0;

  // L'injection de PLATFORM_ID est le secret pour ne pas faire crasher le SSR d'Angular
  constructor(@Inject(PLATFORM_ID) platformId: Object, private ngZone: NgZone) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngAfterViewInit(): void {
    if (this.isBrowser) {
      this.initCanvas();
      this.createMeteors();

      // On exécute l'animation en dehors d'Angular pour des performances maximales
      this.ngZone.runOutsideAngular(() => {
        this.animate();
      });

      window.addEventListener('resize', this.onResize);
    }
  }

  private initCanvas(): void {
    const canvas = this.canvasRef.nativeElement;
    this.ctx = canvas.getContext('2d');
    this.onResize(); // Initialise la taille
  }

  private onResize = (): void => {
    if (!this.canvasRef) return;
    const canvas = this.canvasRef.nativeElement;
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    canvas.width = this.width;
    canvas.height = this.height;
  };

  private createMeteors(): void {
    const meteorCount = 20; // Nombre d'étoiles filantes simultanées
    this.meteors = [];

    // Couleurs basées sur tes images : Orange et Magenta/Violet
    const colors = ['#ff5e00', '#ff00ea', '#ff8c42', '#d500ff'];

    for (let i = 0; i < meteorCount; i++) {
      this.meteors.push(this.generateMeteor(colors));
    }
  }

  private generateMeteor(colors: string[]): any {
    return {
      x: Math.random() * this.width * 2 - this.width, // Commence plus large pour bien couvrir l'écran
      y: Math.random() * this.height * 2 - this.height,
      length: Math.random() * 80 + 40, // Longueur de la traînée
      speed: Math.random() * 2 + 1,    // Vitesse fluide
      color: colors[Math.floor(Math.random() * colors.length)],
      opacity: Math.random() * 0.8 + 0.2
    };
  }

  private animate = (): void => {
    if (!this.ctx) return;

    // Efface le canvas à chaque frame
    this.ctx.clearRect(0, 0, this.width, this.height);

    // Angle de chute (diagonale, environ 45 degrés)
    const angle = Math.PI / 4;
    const cosAngle = Math.cos(angle);
    const sinAngle = Math.sin(angle);

    for (let i = 0; i < this.meteors.length; i++) {
      let m = this.meteors[i];

      // Mise à jour de la position
      m.x += m.speed * cosAngle;
      m.y += m.speed * sinAngle;

      // Calcul de la fin de la traînée (tail)
      const tailX = m.x - m.length * cosAngle;
      const tailY = m.y - m.length * sinAngle;

      // Création du dégradé (Tête lumineuse, queue transparente)
      const gradient = this.ctx.createLinearGradient(m.x, m.y, tailX, tailY);
      gradient.addColorStop(0, m.color); // Tête brillante
      gradient.addColorStop(1, 'transparent'); // Queue fondue

      // Dessin de l'étoile filante
      this.ctx.beginPath();
      this.ctx.moveTo(tailX, tailY);
      this.ctx.lineTo(m.x, m.y);

      this.ctx.lineWidth = 2.5; // Épaisseur fine, "poussière d'étoile"
      this.ctx.strokeStyle = gradient;

      // Effet de lueur (Glow)
      this.ctx.shadowBlur = 10;
      this.ctx.shadowColor = m.color;

      this.ctx.globalAlpha = m.opacity;
      this.ctx.stroke();

      // Si l'étoile sort de l'écran, on la réinitialise en haut/gauche
      if (m.x > this.width + 100 || m.y > this.height + 100) {
        m.x = Math.random() * this.width - 200;
        m.y = -100;
      }
    }

    this.animationFrameId = requestAnimationFrame(this.animate);
  };

  ngOnDestroy(): void {
    if (this.isBrowser) {
      window.removeEventListener('resize', this.onResize);
      cancelAnimationFrame(this.animationFrameId);
    }
  }
}
