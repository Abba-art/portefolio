This file is a merged representation of the entire codebase, combined into a single document by Repomix.

<file_summary>
This section contains a summary of this file.

<purpose>
This file contains a packed representation of the entire repository's contents.
It is designed to be easily consumable by AI systems for analysis, code review,
or other automated processes.
</purpose>

<file_format>
The content is organized as follows:
1. This summary section
2. Repository information
3. Directory structure
4. Repository files (if enabled)
5. Multiple file entries, each consisting of:
  - File path as an attribute
  - Full contents of the file
</file_format>

<usage_guidelines>
- This file should be treated as read-only. Any changes should be made to the
  original repository files, not this packed version.
- When processing this file, use the file path to distinguish
  between different files in the repository.
- Be aware that this file may contain sensitive information. Handle it with
  the same level of security as you would the original repository.
</usage_guidelines>

<notes>
- Some files may have been excluded based on .gitignore rules and Repomix's configuration
- Binary files are not included in this packed representation. Please refer to the Repository Structure section for a complete list of file paths, including binary files
- Files matching patterns in .gitignore are excluded
- Files matching default ignore patterns are excluded
- Files are sorted by Git change count (files with more changes are at the bottom)
</notes>

</file_summary>

<directory_structure>
public/
  certifications/
    cert1.png
    cert2.png
    cert3.png
    cert4.png
  img/
    me-dark.png
    me-light.png
src/
  app/
    components/
      about-section/
        about-section.css
        about-section.html
        about-section.ts
      aurora-background/
        aurora-background.css
        aurora-background.html
        aurora-background.ts
      certifications-intro/
        certifications-intro.css
        certifications-intro.html
        certifications-intro.ts
      certifications-list/
        certifications-list.css
        certifications-list.html
        certifications-list.ts
      contact/
        contact.css
        contact.html
        contact.ts
      hero-section/
        hero-section.css
        hero-section.html
        hero-section.ts
      navbar/
        navbar.css
        navbar.html
        navbar.ts
      projects-section/
        projects-section.css
        projects-section.html
        projects-section.ts
      sticks-background/
        sticks-background.css
        sticks-background.html
        sticks-background.spec.ts
        sticks-background.ts
      ui/
        button/
          button.css
          button.html
          button.spec.ts
          button.ts
        logo/
          logo.css
          logo.html
          logo.spec.ts
          logo.ts
    app.config.server.ts
    app.config.ts
    app.css
    app.html
    app.routes.server.ts
    app.routes.ts
    app.ts
  index.html
  main.server.ts
  main.ts
  server.ts
  styles.css
.editorconfig
.gitignore
.prettierrc
angular.json
package.json
README.md
tsconfig.app.json
tsconfig.json
tsconfig.spec.json
</directory_structure>

<files>
This section contains the contents of the repository's files.

<file path="src/app/components/about-section/about-section.css">
/* --- STRUCTURE PRINCIPALE --- */
.about-container {
  width: 100%;
  min-height: 100vh;
  padding: 100px 5rem;
  background-color: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative; /* Crucial pour contenir l'arrière-plan */
  overflow: hidden;
}

/* L'arrière-plan avec les sticks */
.background-sticks-wrapper {
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 100%;
  z-index: -1;
  opacity: 0.6; /* On l'atténue un peu pour ne pas gêner la lecture */
  pointer-events: none;
}

.about-content-wrapper {
  display: flex;
  gap: 6rem;
  width: 100%;
  max-width: 1200px;
  align-items: center;
  z-index: 10;
}

/* --- ANIMATIONS CROISÉES (Gauche & Droite) --- */
.animate-left, .animate-right {
  opacity: 0;
  transition: all 1s cubic-bezier(0.2, 0.8, 0.2, 1);
  will-change: transform, opacity;
}

/* On ajoute une très légère rotation 3D pour l'entrée, effet premium garanti */
.animate-left { transform: translateX(-80px) rotateY(-10deg); }
.animate-right { transform: translateX(80px) rotateY(10deg); }

.is-visible .animate-left { opacity: 1; transform: translateX(0) rotateY(0); }
.is-visible .animate-right { opacity: 1; transform: translateX(0) rotateY(0); }

/* Animation en cascade des enfants à l'intérieur de la Glass Card */
.animate-right .text-content-inner > * {
  opacity: 0;
  transform: translateY(20px);
  transition: all 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.is-visible .animate-right .text-content-inner > * { opacity: 1; transform: translateY(0); }

.delay-1 { transition-delay: 0.1s; }
.delay-2 { transition-delay: 0.2s; }
.delay-3 { transition-delay: 0.4s; }
.delay-4 { transition-delay: 0.6s; }

/* --- BLOC GAUCHE : IMAGE & BADGE --- */
.about-image-col { flex: 1; position: relative; display: flex; justify-content: center; perspective: 1000px; }

.image-wrapper {
  position: relative; border-radius: 20px; display: inline-block;
  box-shadow: 0 20px 40px rgba(0,0,0,0.3);
}

.grayscale-img {
  width: 100%; max-width: 450px; border-radius: 20px;
  filter: grayscale(100%) contrast(1.1);
  transition: filter 0.6s ease, transform 0.6s ease;
}

.image-wrapper:hover .grayscale-img {
  filter: grayscale(0%) contrast(1);
  transform: scale(1.02);
}

/* Badge Flottant Premium */
.experience-badge {
  position: absolute; bottom: -30px; left: -40px;
  background-color: var(--bg-color);
  padding: 1.5rem 2.5rem; border-radius: 12px;
  display: flex; align-items: center; gap: 1.2rem;
  box-shadow: 0 15px 35px rgba(0,0,0,0.5);
  border-left: 4px solid var(--accent-color);
  border-top: 1px solid rgba(255,255,255,0.05); /* Effet liseré de lumière */
  z-index: 2;
  transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.hover-float:hover {
  transform: translateY(-10px) scale(1.05);
  box-shadow: 0 25px 45px rgba(255, 94, 0, 0.2);
}

.badge-content { display: flex; align-items: center; gap: 15px; }
.badge-content .years { font-size: 3.5rem; font-weight: 800; color: var(--accent-color); line-height: 1; }
.badge-content .text { font-size: 0.95rem; color: var(--text-color); font-weight: 600; line-height: 1.4; opacity: 0.8;}

.badge-decor {
  position: absolute; top: -15px; left: 20px; width: 40px; height: 10px;
  background-image: linear-gradient(90deg, var(--accent-color) 50%, transparent 50%);
  background-size: 10px 100%; opacity: 0.6;
}

/* --- BLOC DROIT : LE GLASSMORPHISM --- */
.about-text-col { flex: 1; display: flex; flex-direction: column; justify-content: center; }

/* Le grain de sel "Pro" : on met une carte translucide derrière le texte pour isoler des sticks animés */
.glass-card {
  background: var(--glass-bg); /* Utilise la variable globale ! */
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 24px;
  padding: 3rem;
  box-shadow: 0 20px 40px rgba(0,0,0,0.1);
}

.section-title { font-size: 2.8rem; color: var(--text-color); margin-bottom: 1.5rem; line-height: 1.2; font-weight: 800;}
.about-description { font-size: 1.05rem; color: var(--text-color); opacity: 0.7; line-height: 1.8; margin-bottom: 2.5rem; }

/* --- BARRES DE PROGRESSION --- */
.skills-container { display: flex; flex-direction: column; gap: 1.8rem; margin-bottom: 3.5rem; }

.skill-info { display: flex; justify-content: space-between; margin-bottom: 0.6rem; font-weight: 600; font-size: 0.95rem; }
.skill-name { color: var(--text-color); transition: color 0.3s ease;}
.skill-percent { color: var(--accent-color); font-weight: 700; }

.progress-bar {
  width: 100%; height: 8px; background-color: rgba(128, 128, 128, 0.15);
  border-radius: 10px; overflow: hidden; position: relative;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--accent-color), var(--neon-pink));
  border-radius: 10px; width: 0;
  transition: width 1.5s cubic-bezier(0.2, 0.8, 0.2, 1) 0.8s;
  position: relative;
}

.is-visible .progress-fill { width: var(--target-width); }

/* Animation Néon Infinie */
.progress-fill::after {
  content: ''; position: absolute; top: 0; left: -100%; width: 50%; height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
  animation: shimmerSkill 2s infinite;
}

@keyframes shimmerSkill { 100% { left: 150%; } }

/* Effets Hover interactifs */
.skill-hover { cursor: default; }
.skill-hover:hover .skill-name { color: var(--accent-color); transform: translateX(5px); }
.skill-hover:hover .progress-fill { box-shadow: 0 0 15px var(--accent-color); filter: brightness(1.2); }

/* --- BOUTONS --- */
.buttons { display: flex; gap: 1.5rem; }

/* --- RESPONSIVE DESIGN --- */
@media screen and (max-width: 968px) {
  .about-container { padding: 100px 2rem; }
  .about-content-wrapper { flex-direction: column; gap: 5rem; }
  .animate-left { transform: translateY(40px) rotateY(0); }
  .animate-right { transform: translateY(40px) rotateY(0); }
  .glass-card { padding: 2rem; }
  .experience-badge { left: 50%; transform: translateX(-50%); bottom: -40px; width: 85%; justify-content: center; }
  .about-text-col { text-align: center; }
  .buttons { justify-content: center; }
  .section-title { font-size: 2.2rem; }
}
</file>

<file path="src/app/components/about-section/about-section.html">
<section id="about" class="about-container" [class.is-visible]="isVisible">
<app-aurora-background></app-aurora-background>
  <div class="background-sticks-wrapper">
    <app-sticks-background></app-sticks-background>
  </div>

  <div class="about-content-wrapper">

    <div class="about-image-col animate-left delay-1">
      <div class="image-wrapper">

        <picture>
          <source srcset="/img/me-dark.png" media="(prefers-color-scheme: dark)">
          <img src="/img/me-light.png" alt="Djibrila Ibrahim" class="grayscale-img" loading="eager" fetchpriority="high">
        </picture>

        <div class="experience-badge hover-float">
          <div class="badge-content">
            <span class="years">{{ animatedYears | number:'2.0-0' }}</span>
            <span class="text">Years of<br>Experience</span>
          </div>
          <div class="badge-decor"></div>
        </div>
      </div>
    </div>

    <div class="about-text-col glass-card animate-right delay-2">

      <div class="text-content-inner">
        <h2 class="section-title">Read About My Coding Journey!</h2>

        <p class="about-description">
          As a Software Engineering student and Full-Stack Developer, I transform complex problems into elegant, scalable digital solutions. From designing intuitive interfaces to architecting robust backend systems, my journey is driven by a relentless passion for modern web technologies and continuous learning.
        </p>

        <div class="skills-container delay-3">

          <div class="skill skill-hover">
            <div class="skill-info">
              <span class="skill-name">Frontend (Angular, React, Next.js)</span>
              <span class="skill-percent">90%</span>
            </div>
            <div class="progress-bar"><div class="progress-fill" style="--target-width: 90%;"></div></div>
          </div>

          <div class="skill skill-hover">
            <div class="skill-info">
              <span class="skill-name">Backend (Node.js, NestJS, AdonisJS, HonoJS)</span>
              <span class="skill-percent">85%</span>
            </div>
            <div class="progress-bar"><div class="progress-fill" style="--target-width: 85%;"></div></div>
          </div>

          <div class="skill skill-hover">
            <div class="skill-info">
              <span class="skill-name">Databases (PostgreSQL, Prisma)</span>
              <span class="skill-percent">85%</span>
            </div>
            <div class="progress-bar"><div class="progress-fill" style="--target-width: 85%;"></div></div>
          </div>

          <div class="skill skill-hover">
            <div class="skill-info">
              <span class="skill-name">UI/UX Design</span>
              <span class="skill-percent">75%</span>
            </div>
            <div class="progress-bar"><div class="progress-fill" style="--target-width: 75%;"></div></div>
          </div>

        </div>

        <div class="buttons delay-4">
          <app-button href="#contact">Hire Me!</app-button>
          <app-button href="#about" variant="secondary">About Me</app-button>
        </div>
      </div>

    </div>
  </div>

</section>
</file>

<file path="src/app/components/about-section/about-section.ts">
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
</file>

<file path="src/app/components/aurora-background/aurora-background.css">
.meteor-canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  pointer-events: none; /* Laisse passer la souris pour cliquer sur tes boutons */
  opacity: 0.8; /* Ajuste l'opacité générale si besoin */
}
</file>

<file path="src/app/components/aurora-background/aurora-background.html">
<canvas #meteorCanvas class="meteor-canvas"></canvas>
</file>

<file path="src/app/components/aurora-background/aurora-background.ts">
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
</file>

<file path="src/app/components/certifications-intro/certifications-intro.css">
/* Sécurité globale pour tuer l'overflow X (à mettre ici ou dans ton style.css global) */
html, body {
  overflow-x: hidden;
  width: 100%;
}

.intro-scroll-container {
  height: 300vh; /* Garde la page figée */
  background-color: var(--bg-color);
  position: relative;
  z-index: 20;
  overscroll-behavior: none; /* Empêche l'effet de rebond sur mobile */
}

.sticky-viewport {
  position: sticky;
  top: 0;
  width: 100%;
  height: 100vh;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--bg-color);
  z-index: 1;
  contain: paint layout; /* C'EST LA CLÉ ANTI-OVERFLOW ! L'élément zoomé ne cassera pas le layout */
}

.transition-overlay {
  position: absolute; /* Modifié de fixed à absolute pour rester dans le conteneur */
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: var(--accent-color);
  opacity: 0;
  z-index: 50;
  pointer-events: none;
  will-change: opacity;
}

.zoom-wrapper {
  position: absolute; /* Sort l'élément du flux pour un zoom centré parfait */
  width: 100vw;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  will-change: transform;
  transform-origin: 50% 50%;
}

.zoom-svg {
  width: 90vw;
  max-width: 1000px;
  overflow: visible;
}

.svg-text text {
  font-family: 'Roboto Mono', monospace;
  font-size: 100px;
  font-weight: 900;
  fill: var(--text-color);
}

.svg-text .orange-letter {
  fill: var(--accent-color);
}

/* Ajustement pour que le I soit plus gros de base sur téléphone */
@media screen and (max-width: 768px) {
  .zoom-svg {
    width: 100vw;
  }
  .svg-text text {
    font-size: 130px;
  }
}
</file>

<file path="src/app/components/certifications-intro/certifications-intro.html">
<app-aurora-background></app-aurora-background>
<div class="intro-scroll-container" #scrollContainer>
  <div class="sticky-viewport">

    <div class="transition-overlay" #transitionOverlay></div>

    <div class="zoom-wrapper" #zoomWrapper>
      <svg class="zoom-svg" viewBox="0 0 1000 200" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
        <g class="svg-text" dominant-baseline="middle">
          <text x="470" y="100" text-anchor="end">CERTIF</text>
          <text x="500" y="100" text-anchor="middle" class="orange-letter">I</text>
          <text x="530" y="100" text-anchor="start">CATIONS</text>
        </g>
      </svg>
    </div>

  </div>
</div>
</file>

<file path="src/app/components/certifications-intro/certifications-intro.ts">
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
</file>

<file path="src/app/components/contact/contact.css">
/* --- GLOBAL WRAPPER --- */
.contact-wrapper {
  position: relative; width: 100%; min-height: 100vh; display: flex; align-items: center; justify-content: center;
  overflow: hidden; padding: 6rem 5rem; background-color: var(--bg-color); z-index: 10;
}

.aurora-container {
  position: absolute; top: 0; left: 0; width: 100%; height: 100%;
  z-index: 0; opacity: 0.6; pointer-events: none;
}

.contact-content {
  position: relative; z-index: 2; width: 100%; max-width: 1400px;
  display: grid; grid-template-columns: 1fr 1fr; gap: 6rem; align-items: center;
}

/* --- LEFT COLUMN (TEXT) --- */
.contact-info { color: var(--text-color); }
.contact-title { font-size: 4.5rem; font-weight: 900; line-height: 1.1; margin-bottom: 2rem; text-transform: uppercase;}
.accent-text { color: var(--accent-color); }
.contact-desc { font-family: 'Roboto Mono', monospace; font-size: 1.1rem; line-height: 1.6; opacity: 0.8; margin-bottom: 4rem; max-width: 500px; }

.info-grid { display: grid; gap: 2rem; }
.info-block { display: flex; flex-direction: column; gap: 0.5rem; }
.info-label { font-family: 'Roboto Mono', monospace; font-size: 0.85rem; opacity: 0.5; }
.info-value { font-size: 1.2rem; font-weight: 700; }

.mail-link, .social-links a { font-family: 'Roboto Mono', monospace; font-weight: 700; color: var(--text-color); text-decoration: none; position: relative; padding-bottom: 0.2rem; transition: color 0.3s; }
.mail-link::after, .social-links a::after { content: ''; position: absolute; bottom: 0; left: 0; width: 0%; height: 2px; background-color: var(--accent-color); transition: width 0.3s ease; }
.mail-link:hover, .social-links a:hover { color: var(--accent-color); }
.mail-link:hover::after, .social-links a:hover::after { width: 100%; }
.social-links { display: flex; gap: 1.5rem; }

/* --- RIGHT COLUMN (GLASSMORPHISM FORM) --- */
.glass-form {
  background: var(--glass-bg); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1); padding: 3.5rem; display: flex; flex-direction: column; gap: 2.5rem;
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.2); animation: fadeIn 0.5s ease forwards;
}

@keyframes fadeIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }

/* HEADER & BARCODE */
.form-header { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 1rem; }
.form-header h3 { font-family: 'Roboto Mono', monospace; font-size: 1.1rem; font-weight: 700; color: var(--accent-color); opacity: 0.8; margin: 0;}

/* Le faux code barre généré en CSS pur (Réintégré !) */
.barcode {
  width: 80px; height: 15px; opacity: 0.3; transition: all 0.4s ease;
  background-image: linear-gradient(to right,
    var(--text-color) 0%, var(--text-color) 10%, transparent 10%, transparent 15%,
    var(--text-color) 15%, var(--text-color) 25%, transparent 25%, transparent 35%,
    var(--text-color) 35%, var(--text-color) 40%, transparent 40%, transparent 50%,
    var(--text-color) 50%, var(--text-color) 70%, transparent 70%, transparent 80%,
    var(--text-color) 80%, var(--text-color) 90%, transparent 90%, transparent 100%
  );
}

/* L'animation du code barre quand le formulaire est survolé */
.glass-form:hover .barcode { opacity: 0.8; filter: drop-shadow(0 0 5px var(--accent-color)); }

/* --- INPUTS & FLOATING LABELS --- */
.input-group { position: relative; width: 100%; margin-bottom: 0.5rem;}
.input-group input, .input-group textarea {
  width: 100%; background: transparent; border: none; border-bottom: 1px solid rgba(255,255,255,0.2);
  padding: 1rem 0; font-family: 'Roboto Mono', monospace; font-size: 1rem; color: var(--text-color);
  outline: none; resize: none; transition: border-color 0.3s;
}

.input-group label {
  position: absolute; top: 1rem; left: 0; font-family: 'Roboto Mono', monospace; font-size: 1rem;
  color: var(--text-color); opacity: 0.5; pointer-events: none; transition: all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.input-border {
  position: absolute; bottom: 0; left: 0; width: 0%; height: 2px;
  background-color: var(--accent-color); transition: width 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.input-group input:focus ~ label, .input-group textarea:focus ~ label,
.input-group input:not(:placeholder-shown) ~ label, .input-group textarea:not(:placeholder-shown) ~ label {
  top: -1.2rem; font-size: 0.8rem; color: var(--accent-color); opacity: 1;
}

.input-group input:focus ~ .input-border, .input-group textarea:focus ~ .input-border { width: 100%; }

/* --- GESTION DES ERREURS --- */
.error-msg {
  position: absolute; bottom: -1.5rem; left: 0; font-family: 'Roboto Mono', monospace;
  font-size: 0.75rem; color: #ff4444; opacity: 0; transform: translateY(-5px); transition: all 0.3s ease;
}

.input-group.has-error input, .input-group.has-error textarea { border-bottom-color: rgba(255, 68, 68, 0.3); }
.input-group.has-error label { color: #ff4444 !important; opacity: 1; }
.input-group.has-error .input-border { background-color: #ff4444; width: 100%; }
.input-group.has-error .error-msg { opacity: 1; transform: translateY(0); }

/* --- SUBMIT BUTTON --- */
.submit-btn {
  background-color: transparent; border: 1px solid var(--text-color); color: var(--text-color);
  padding: 1.2rem 2rem; font-family: 'Roboto Mono', monospace; font-size: 1rem; font-weight: 800;
  cursor: pointer; display: flex; align-items: center; justify-content: space-between; gap: 1rem;
  transition: all 0.3s ease; overflow: hidden; position: relative; margin-top: 1rem;
}

.submit-btn::before {
  content: ''; position: absolute; top: 0; left: -100%; width: 100%; height: 100%;
  background-color: var(--accent-color); transition: left 0.4s cubic-bezier(0.2, 0.8, 0.2, 1); z-index: -1;
}

.submit-btn:not(:disabled):hover { border-color: var(--accent-color); color: var(--bg-color); }
.submit-btn:not(:disabled):hover::before { left: 0; }
.submit-btn:not(:disabled):hover svg { transform: translateX(5px); }
.submit-btn svg { transition: transform 0.3s ease; }

.submit-btn:disabled { opacity: 0.5; cursor: not-allowed; }
.loading-text { animation: pulse 1.5s infinite; color: var(--accent-color); }
@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }

/* --- SUCCESS VIEW (NATIVE MAIL APP REDIRECT) --- */
.success-view { text-align: center; align-items: center; justify-content: center; min-height: 450px; }
.success-icon {
  width: 80px; height: 80px; border-radius: 50%; background-color: var(--accent-color);
  display: flex; align-items: center; justify-content: center; margin-bottom: 1.5rem;
  box-shadow: 0 0 30px rgba(255, 165, 0, 0.4); animation: popIn 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
}

@keyframes popIn { 0% { transform: scale(0); } 70% { transform: scale(1.1); } 100% { transform: scale(1); } }

.success-title { font-family: 'Roboto Mono', monospace; font-size: 1.8rem; font-weight: 800; margin-bottom: 1rem; color: var(--text-color); }
.success-desc { font-size: 1rem; opacity: 0.7; margin-bottom: 2.5rem; max-width: 80%; line-height: 1.6; }

.reset-btn {
  background: transparent; border: none; color: var(--accent-color); font-family: 'Roboto Mono', monospace;
  font-size: 0.9rem; font-weight: 700; cursor: pointer; text-decoration: underline; transition: opacity 0.3s;
}
.reset-btn:hover { opacity: 0.7; }

/* --- ENTRY ANIMATIONS --- */
.animate-left { opacity: 0; transform: translateX(-50px); transition: all 1s cubic-bezier(0.2, 0.8, 0.2, 1); }
.animate-right { opacity: 0; transform: translateX(50px); transition: all 1s cubic-bezier(0.2, 0.8, 0.2, 1) 0.2s; }
.contact-wrapper.is-visible .animate-left { opacity: 1; transform: translateX(0); }
.contact-wrapper.is-visible .animate-right { opacity: 1; transform: translateX(0); }

/* --- RESPONSIVE MOBILE --- */
@media screen and (max-width: 1024px) {
  .contact-wrapper { padding: 4rem 2rem; }
  .contact-content { grid-template-columns: 1fr; gap: 4rem; }
  .contact-title { font-size: 3rem; }
  .glass-form { padding: 2rem; }
}
</file>

<file path="src/app/components/contact/contact.html">
<section id="contact" class="contact-wrapper" [class.is-visible]="isVisible">

  <div class="aurora-container">
    <app-aurora-background></app-aurora-background>
  </div>

  <div class="contact-content">

    <div class="contact-info animate-left">
      <h2 class="contact-title">
        LET'S BUILD<br>
        <span class="accent-text">SOMETHING.</span>
      </h2>
      <p class="contact-desc">
        Currently open to new opportunities in Full-Stack Web Development.
        Whether you have a question, a project proposal, or just want to say hi, my inbox is always open!
      </p>

      <div class="info-grid">
        <div class="info-block">
          <span class="info-label">// IDENTITY_</span>
          <span class="info-value">Djibrila Ibrahim (Abba)</span>
        </div>

        <div class="info-block">
          <span class="info-label">// ROLE_</span>
          <span class="info-value">Full-Stack Web Developer</span>
        </div>

        <div class="info-block">
          <span class="info-label">// MAIL_</span>
          <span class="info-value">
            <a href="mailto:iabba1374@gmail.com" class="mail-link">iabba1374&#64;gmail.com</a>
          </span>
        </div>

        <div class="info-block">
          <span class="info-label">// SOCIALS_</span>
          <div class="social-links">
            <a href="https://www.linkedin.com/in/djibril-ibrahim-1722993a4" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://github.com/Abba-art" target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
        </div>
      </div>
    </div>

    <div class="contact-form-container animate-right">

      <form class="glass-form" *ngIf="!isSuccess" (ngSubmit)="onSubmit(contactForm)" #contactForm="ngForm" novalidate>

        <div class="form-header">
          <h3>/ INITIATE_CONNECTION</h3>
          <div class="barcode"></div>
        </div>

        <div class="input-group" [class.has-error]="nameCtrl.invalid && nameCtrl.touched">
          <input type="text" id="name" name="name" [(ngModel)]="formData.name" #nameCtrl="ngModel" required minlength="2" placeholder=" " autocomplete="off">
          <label for="name">Name</label>
          <div class="input-border"></div>
          <span class="error-msg">Name is required (min 2 chars).</span>
        </div>

        <div class="input-group" [class.has-error]="emailCtrl.invalid && emailCtrl.touched">
          <input type="email" id="email" name="email" [(ngModel)]="formData.email" #emailCtrl="ngModel" required pattern="[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$" placeholder=" " autocomplete="off">
          <label for="email">Email</label>
          <div class="input-border"></div>
          <span class="error-msg">Valid email address is required.</span>
        </div>

        <div class="input-group" [class.has-error]="msgCtrl.invalid && msgCtrl.touched">
          <textarea id="message" name="message" [(ngModel)]="formData.message" #msgCtrl="ngModel" required minlength="10" placeholder=" " rows="4"></textarea>
          <label for="message">Message</label>
          <div class="input-border"></div>
          <span class="error-msg">Message cannot be empty.</span>
        </div>

        <button type="submit" class="submit-btn" [disabled]="isSubmitting">
          <span *ngIf="!isSubmitting">COMPILE_DATA</span>
          <span *ngIf="isSubmitting" class="loading-text">ENCRYPTING_PAYLOAD...</span>

          <svg *ngIf="!isSubmitting" viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </button>

      </form>

      <div class="glass-form success-view" *ngIf="isSuccess">
        <div class="success-icon">
          <svg viewBox="0 0 24 24" width="48" height="48" stroke="var(--bg-color)" stroke-width="2" fill="none">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
        <h3 class="success-title">DATA_COMPILED</h3>
        <p class="success-desc">
          Launching your native secure mail protocol.<br>
          <span style="opacity: 0.5; font-size: 0.85rem; display: block; margin-top: 1rem;">If the app didn't open automatically, you can <a href="mailto:iabba1374@gmail.com" style="color: var(--accent-color);">click here</a>.</span>
        </p>
        <button class="reset-btn" (click)="resetForm()">RETURN</button>
      </div>

    </div>
  </div>
</section>
</file>

<file path="src/app/components/hero-section/hero-section.css">
/* --- STRUCTURE DE BASE --- */
.hero-container {
  position: relative;
  width: 100%;
  height: 100vh;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 5rem;
  background-color: transparent;
  gap: 2rem;
  overflow: hidden;
}

/* --- ANIMATIONS CSS EN CASCADE --- */
.animate-item {
  opacity: 0;
  transform: translateY(40px);
  transition: opacity 0.8s cubic-bezier(0.2, 0.8, 0.2, 1), transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.hero-container.is-visible .animate-item {
  opacity: 1;
  transform: translateY(0);
}

.delay-1 { transition-delay: 0.1s; }
.delay-2 { transition-delay: 0.2s; }
.delay-3 { transition-delay: 0.3s; }
.delay-4 { transition-delay: 0.4s; }
.delay-5 { transition-delay: 0.5s; }
.delay-6 { transition-delay: 0.6s; }

/* --- LE FOND DIGITAL --- */
.digital-grid {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background-image: radial-gradient(var(--text-color) 1px, transparent 1px);
  background-size: 40px 40px;
  opacity: 0.05;
  z-index: -2;
  pointer-events: none;
  animation: bgMove 20s linear infinite;
}

/* --- LES BÂTONNETS ANIMÉS --- */
.stick-repeat {
  position: absolute;
  top: 0; left: -5%; width: 50%; height: 100%;
  display: flex;
  justify-content: space-evenly;
  z-index: -1;
  opacity: 0.15;
  transform: skewX(-15deg);
}

.stick {
  width: 4px; height: 100%; border-radius: 50px;
  animation: pulseHeight 3s ease-in-out infinite alternate;
}

.stick:nth-child(odd) {
  background: linear-gradient(to bottom, transparent, var(--accent-color), transparent);
  animation-delay: 0.5s;
}

.stick:nth-child(even) {
  background: linear-gradient(to bottom, transparent, var(--secondary-color), transparent);
  animation-delay: 1s;
}

/* --- BLOC GAUCHE --- */
.left-content-header {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  width: 40%;
  z-index: 10;
}

.welcome-badge {
  background-color: var(--accent-color);
  color: #fff;
  padding: 0.5rem 1rem;
  display: inline-block;
  position: relative;
  margin-bottom: 1.5rem;
  border-radius: 4px;
  font-weight: 500;
  box-shadow: 0 4px 15px rgba(255, 94, 0, 0.4);
}

.welcome-badge::after {
  content: '';
  position: absolute;
  left: 20px;
  bottom: -8px;
  border-left: 8px solid transparent;
  border-right: 8px solid transparent;
  border-top: 8px solid var(--accent-color);
}

h1 { font-size: 3.5rem; margin: 0.5rem 0; color: var(--text-color); }
.main-subtitle { font-size: 1.2rem; color: var(--text-color); opacity: 0.8; margin-bottom: 0.5rem; }
.short-bio { opacity: 0.6; line-height: 1.6; }

/* --- BOUTONS --- */
.buttons { display: flex; gap: 1.5rem; margin-top: 2rem; }

.highlight-btn {
  position: relative;
  overflow: hidden;
  padding: 0.8rem 1.8rem;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  z-index: 1;
}

.btn-primary { background-color: var(--accent-color); color: white; border: 2px solid var(--accent-color); }
.btn-secondary { background-color: transparent; color: var(--text-color); border: 2px solid var(--text-color); }

.highlight-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 20px rgba(0,0,0,0.2);
}

.highlight-btn::before {
  content: '';
  position: absolute;
  top: 0; left: -100%; width: 50%; height: 100%;
  background: linear-gradient(to right, transparent, rgba(255,255,255,0.4), transparent);
  transform: skewX(-25deg);
  z-index: -1;
  animation: autoShimmer 1.5s cubic-bezier(0.2, 0.8, 0.2, 1) 1s;
}

.highlight-btn:hover::before {
  animation: hoverShimmer 0.6s ease-in-out;
}

/* --- EFFET 3D ET IMAGE DYNAMIQUE --- */
.right-content-header {
  width: 45%;
  display: flex;
  justify-content: center;
  perspective: 1000px;
  z-index: 10;
}

.image-3d-wrapper {
  width: 100%;
  max-width: 500px;
  height: 550px;
  position: relative;
  transform-style: preserve-3d;
  transition: transform 0.6s cubic-bezier(0.25, 0.8, 0.25, 1);
  border-radius: 20px;
  box-shadow: 0 15px 35px rgba(0,0,0,0.2);
}

.image-layer {
  width: 100%;
  height: 100%;
  object-fit: cover; /* Indispensable pour une balise <img> */
  border-radius: 20px;
  position: absolute;
  top: 0;
  left: 0;
  transition: transform 0.4s ease;
}

.image-3d-wrapper::after {
  content: '';
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  border-radius: 20px;
  background: linear-gradient(135deg, rgba(255,255,255,0.2) 0%, transparent 50%);
  opacity: 0;
  transition: opacity 0.6s ease;
  pointer-events: none; /* Évite que le pseudo-élément bloque le hover */
}

.image-3d-wrapper:hover {
  transform: rotateX(8deg) rotateY(-12deg) scale3d(1.05, 1.05, 1.05);
  box-shadow: 20px 30px 40px rgba(0,0,0,0.4);
}

.image-3d-wrapper:hover::after { opacity: 1; }
/* --- KEYFRAMES --- */
@keyframes bgMove {
  0% { background-position: 0 0; }
  100% { background-position: 40px 40px; }
}

@keyframes pulseHeight {
  0% { transform: scaleY(0.8); opacity: 0.5; }
  100% { transform: scaleY(1.2); opacity: 1; }
}

@keyframes autoShimmer {
  0% { left: -100%; }
  100% { left: 150%; }
}

@keyframes hoverShimmer {
  0% { left: -100%; }
  100% { left: 150%; }
}

/* --- RESPONSIVE DESIGN --- */
@media screen and (max-width: 1024px) {
  .hero-container {
    flex-direction: column;
    justify-content: center;
    padding: 120px 2rem 2rem 2rem;
    height: auto;
    min-height: 100vh;
    text-align: center;
  }

  .left-content-header { width: 100%; align-items: center; z-index: 10; }
  .welcome-badge::after { left: 50%; transform: translateX(-50%); }
  .buttons { justify-content: center; flex-wrap: wrap; }
  .right-content-header { width: 100%; margin-top: 3rem; }
  .image-3d-wrapper { height: 400px; }
  .stick-repeat { width: 100%; left: 0; }
}
</file>

<file path="src/app/components/hero-section/hero-section.ts">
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
</file>

<file path="src/app/components/projects-section/projects-section.css">
/* --- SCROLL MECHANICS --- */
.scroll-wrapper {
  height: 600vh;
  position: relative;
  background-color: transparent;
}

.sticky-container {
  position: sticky;
  top: 0;
  width: 100%;
  height: 100vh;
  overflow: hidden;
}

/* --- FOND AURORE & TITRE --- */
.background-aurora {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  opacity: 0.8;
}

.background-title {
  position: absolute;
  top: 5%;
  left: 5%;
  font-family: 'Roboto Mono', monospace;
  font-size: 8vw;
  font-weight: 900;
  color: var(--text-color);
  opacity: 0.07;
  z-index: 0;
  white-space: nowrap;
  pointer-events: none;
}

.cards-canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

/* --- CARTES BRUTALISTES & TRANSPARENTES --- */
.project-card {
  position: absolute;
  top: 0;
  left: 0;
  width: 50vw;
  min-width: 650px;
  height: 55vh;
  min-height: 450px;

  background: var(--glass-bg);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);

  border: 1px solid var(--text-color);
  border-radius: 0;
  box-shadow: none;

  pointer-events: auto;
  will-change: transform, opacity;
  overflow: hidden;
  transition: border-color 0.4s ease;
}

.project-card:hover {
  border-color: var(--accent-color);
}

/* --- EFFET SHIMMER (BALAYAGE) --- */
.card-shimmer {
  position: absolute;
  top: 0;
  left: -100%;
  width: 50%;
  height: 100%;
  background: linear-gradient(to right, transparent, rgba(255, 255, 255, 0.15), transparent);
  transform: skewX(-25deg);
  z-index: 5;
  pointer-events: none;
}

.project-card:hover .card-shimmer {
  animation: sweep 0.8s ease-in-out forwards;
}

@keyframes sweep {
  0% { left: -100%; }
  100% { left: 200%; }
}

/* --- GRILLE INTERNE --- */
.card-grid {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  width: 100%;
  height: 100%;
  position: relative;
  z-index: 10;
}

.project-info {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 3rem;
  border-right: 1px solid var(--text-color);
  will-change: transform, opacity;
}
.tech-logo.colored {
  filter: none !important;
  opacity: 1 !important;
}

.info-header { display: flex; flex-direction: column; gap: 0.5rem; }

.project-index {
  font-family: 'Roboto Mono', monospace;
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--accent-color);
}

.project-title {
  font-size: 2.8rem;
  font-weight: 800;
  line-height: 1.1;
  text-transform: uppercase;
  color: var(--text-color);
}

.project-desc {
  font-family: 'Roboto Mono', monospace;
  font-size: 0.95rem;
  line-height: 1.6;
  color: var(--text-color);
  opacity: 0.8;
}

/* --- BADGES ET LOGOS --- */
.meta-row { display: flex; align-items: center; justify-content: space-between; }

.role-badge {
  font-family: 'Roboto Mono', monospace;
  font-size: 0.7rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 1px;
  padding: 0.3rem 0.8rem;
  border: 1px solid var(--text-color);
  color: var(--text-color);
}

.tech-stack {
  display: flex;
  gap: 1.5rem;
  align-items: center;
  margin-top: 2rem;
}

.tech-logo {
  width: 30px;
  height: 30px;
  /* Utilisation du filtre pour harmoniser selon le thème */
  filter: grayscale(100%) brightness(0) invert(var(--theme-invert, 0));
  transition: all 0.4s ease;
}

.project-card:hover .tech-logo {
  filter: grayscale(0%) brightness(1);
  transform: scale(1.1);
}

/* --- VISUEL --- */
.project-visual {
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;
}

.placeholder-pattern {
  background-image: repeating-linear-gradient(
    -45deg, transparent, transparent 10px, var(--text-color) 10px, var(--text-color) 11px
  );
  opacity: 0.05;
  transition: opacity 0.4s ease;
}

.project-card:hover .placeholder-pattern {
  opacity: 0.15;
}

/* --- RESPONSIVE DESIGN --- */
@media screen and (max-width: 1024px) {
  .project-card {
    width: 90vw;
    min-width: 0;
    height: 65vh;
  }

  .card-grid {
    grid-template-columns: 1fr;
    grid-template-rows: auto 1fr;
  }

  .project-info {
    padding: 1.5rem;
    border-right: none;
    border-bottom: 1px solid var(--text-color);
  }

  .project-title { font-size: 2rem; }
  .project-desc { font-size: 0.85rem; margin: 1rem 0; }
  .tech-stack { margin-top: 1rem; }
}
</file>

<file path="src/app/components/projects-section/projects-section.html">
<section id="projects" class="scroll-wrapper" #scrollWrapper>

  <div class="sticky-container">
    <div class="background-aurora"><app-aurora-background></app-aurora-background></div>
    <h2 class="background-title">SELECTED WORKS_</h2>

    <div class="cards-canvas">

      <!-- 01. ZEMO -->
      <article class="project-card" #projectCard>
        <div class="card-inner"> <!-- LE WRAPPER POUR L'ELEVATION HOVER -->
          <div class="card-shimmer"></div>
          <div class="card-grid">
            <div class="project-info">
              <div class="info-header">
                <div class="meta-row">
                  <span class="project-index">01.</span>
                  <span class="role-badge">FULL-STACK</span>
                </div>
                <h3 class="project-title">ZEMO MOBILITY</h3>
              </div>
              <p class="project-desc">Intelligent urban mobility platform. Built for real-time fleet tracking, geofenced zones, and AI-driven command processing at scale.</p>
              <div class="tech-stack">
                <img src="https://cdn.simpleicons.org/react" alt="React" class="tech-logo colored">
                <img src="https://cdn.simpleicons.org/nextdotjs" alt="Next.js" class="tech-logo colored">
                <img src="https://cdn.simpleicons.org/nestjs" alt="NestJS" class="tech-logo colored">
                <img src="https://cdn.simpleicons.org/postgresql" alt="PostgreSQL" class="tech-logo colored">
              </div>
            </div>
            <div class="project-visual placeholder-pattern"></div>
          </div>
        </div>
      </article>

      <!-- 02. N8N AUTOMATION -->
      <article class="project-card" #projectCard>
        <div class="card-inner">
          <div class="card-shimmer"></div>
          <div class="card-grid">
            <div class="project-info">
              <div class="info-header">
                <div class="meta-row">
                  <span class="project-index">02.</span>
                  <span class="role-badge">AUTOMATION</span>
                </div>
                <h3 class="project-title">N8N AI WORKFLOWS</h3>
              </div>
              <p class="project-desc">Autonomous content creation engine. Orchestrates LLMs to curate, summarize, and distribute technical insights across global platforms.</p>
              <div class="tech-stack">
                <img src="https://cdn.simpleicons.org/n8n" alt="n8n" class="tech-logo colored">
                <img src="https://cdn.simpleicons.org/openai" alt="OpenAI" class="tech-logo colored">
                <img src="https://cdn.simpleicons.org/docker" alt="Docker" class="tech-logo colored">
              </div>
            </div>
            <div class="project-visual placeholder-pattern"></div>
          </div>
        </div>
      </article>

      <!-- 03. ADC PLATFORM -->
      <article class="project-card" #projectCard>
        <div class="card-inner">
          <div class="card-shimmer"></div>
          <div class="card-grid">
            <div class="project-info">
              <div class="info-header">
                <div class="meta-row">
                  <span class="project-index">03.</span>
                  <span class="role-badge">FRONTEND</span>
                </div>
                <h3 class="project-title">ADC ACADEMIC</h3>
              </div>
              <p class="project-desc">Enterprise academic resource planner. High-performance UI designed to optimize course attribution and faculty quota tracking.</p>
              <div class="tech-stack">
                <img src="https://cdn.simpleicons.org/angular" alt="Angular" class="tech-logo colored">
                <img src="https://cdn.simpleicons.org/typescript" alt="TypeScript" class="tech-logo colored">
                <img src="https://cdn.simpleicons.org/tailwindcss" alt="Tailwind" class="tech-logo colored">
              </div>
            </div>
            <div class="project-visual placeholder-pattern"></div>
          </div>
        </div>
      </article>

      <!-- 04. FIN-AI -->
      <article class="project-card" #projectCard>
        <div class="card-inner">
          <div class="card-shimmer"></div>
          <div class="card-grid">
            <div class="project-info">
              <div class="info-header">
                <div class="meta-row">
                  <span class="project-index">04.</span>
                  <span class="role-badge">FULL-STACK</span>
                </div>
                <h3 class="project-title">FIN-AI TRACKER</h3>
              </div>
              <p class="project-desc">Predictive finance dashboard utilizing ML for expenditure analysis. Provides visual insights into savings patterns and budget health.</p>
              <div class="tech-stack">
                <img src="https://cdn.simpleicons.org/react" alt="React" class="tech-logo colored">
                <img src="https://cdn.simpleicons.org/adonisjs" alt="AdonisJS" class="tech-logo colored">
                <img src="https://cdn.simpleicons.org/prisma" alt="Prisma" class="tech-logo colored">
              </div>
            </div>
            <div class="project-visual placeholder-pattern"></div>
          </div>
        </div>
      </article>

      <!-- 05. AUTO-POSTER BOT -->
      <article class="project-card" #projectCard>
        <div class="card-inner">
          <div class="card-shimmer"></div>
          <div class="card-grid">
            <div class="project-info">
              <div class="info-header">
                <div class="meta-row">
                  <span class="project-index">05.</span>
                  <span class="role-badge">BACKEND</span>
                </div>
                <h3 class="project-title">AUTO-POSTER BOT</h3>
              </div>
              <p class="project-desc">Robust orchestration engine for headless social media publishing. Implements autonomous workflows to maintain continuous professional visibility.</p>
              <div class="tech-stack">
                <img src="https://cdn.simpleicons.org/nodedotjs" alt="Node.js" class="tech-logo colored">
                <img src="https://cdn.simpleicons.org/puppeteer" alt="Puppeteer" class="tech-logo colored">
                <img src="https://cdn.simpleicons.org/hono" alt="Hono" class="tech-logo colored">
              </div>
            </div>
            <div class="project-visual placeholder-pattern"></div>
          </div>
        </div>
      </article>

      <!-- 06. K8S ARCHITECTURE -->
      <article class="project-card" #projectCard>
        <div class="card-inner">
          <div class="card-shimmer"></div>
          <div class="card-grid">
            <div class="project-info">
              <div class="info-header">
                <div class="meta-row">
                  <span class="project-index">06.</span>
                  <span class="role-badge">DEVOPS</span>
                </div>
                <h3 class="project-title">K8S CLUSTER</h3>
              </div>
              <p class="project-desc">Resilient microservices architecture. Leveraging K8s orchestration for domain isolation, high availability, and horizontal scaling.</p>
              <div class="tech-stack">
                <img src="https://cdn.simpleicons.org/kubernetes" alt="Kubernetes" class="tech-logo colored">
                <img src="https://cdn.simpleicons.org/docker" alt="Docker" class="tech-logo colored">
                <img src="https://cdn.simpleicons.org/redis" alt="Redis" class="tech-logo colored">
              </div>
            </div>
            <div class="project-visual placeholder-pattern"></div>
          </div>
        </div>
      </article>

      <!-- 07. E-COMMERCE CORE -->
      <article class="project-card" #projectCard>
        <div class="card-inner">
          <div class="card-shimmer"></div>
          <div class="card-grid">
            <div class="project-info">
              <div class="info-header">
                <div class="meta-row">
                  <span class="project-index">07.</span>
                  <span class="role-badge">BACKEND</span>
                </div>
                <h3 class="project-title">E-COM CORE</h3>
              </div>
              <p class="project-desc">Distributed transaction engine. Handles multi-currency payments, inventory sync, and order processing with strict ACID compliance.</p>
              <div class="tech-stack">
                <img src="https://cdn.simpleicons.org/nestjs" alt="NestJS" class="tech-logo colored">
                <img src="https://cdn.simpleicons.org/prisma" alt="Prisma" class="tech-logo colored">
                <img src="https://cdn.simpleicons.org/postgresql" alt="PostgreSQL" class="tech-logo colored">
              </div>
            </div>
            <div class="project-visual placeholder-pattern"></div>
          </div>
        </div>
      </article>

      <!-- 08. PORTFOLIO ENGINE -->
      <article class="project-card" #projectCard>
        <div class="card-inner">
          <div class="card-shimmer"></div>
          <div class="card-grid">
            <div class="project-info">
              <div class="info-header">
                <div class="meta-row">
                  <span class="project-index">08.</span>
                  <span class="role-badge">FULL-STACK</span>
                </div>
                <h3 class="project-title">INTERACTIVE ENGINE</h3>
              </div>
              <p class="project-desc">High-performance engine powering this site. Built with Angular SSR, advanced scroll-jacking and LERP math for a buttery smooth experience.</p>
              <div class="tech-stack">
                <img src="https://cdn.simpleicons.org/angular" alt="Angular" class="tech-logo colored">
                <img src="https://cdn.simpleicons.org/css3" alt="CSS" class="tech-logo colored">
                <img src="https://cdn.simpleicons.org/typescript" alt="TypeScript" class="tech-logo colored">
              </div>
            </div>
            <div class="project-visual placeholder-pattern"></div>
          </div>
        </div>
      </article>

    </div>
  </div>
</section>
</file>

<file path="src/app/components/projects-section/projects-section.ts">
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
</file>

<file path="src/app/components/sticks-background/sticks-background.css">
.stick-repeat {
  position: absolute;
  top: 0;
  left: -5%;
  width: 50%;
  height: 100%;
  display: flex;
  justify-content: space-evenly;
  z-index: 0;
  opacity: 0.15;
  transform: skewX(-15deg);
  pointer-events: none; /* Empêche les clics accidentels */
}

.stick {
  width: 4px;
  height: 100%;
  border-radius: 50px;
  animation: pulseHeight 3s ease-in-out infinite alternate;
}

.stick:nth-child(odd) {
  background: linear-gradient(to bottom, transparent, var(--accent-color), transparent);
  animation-delay: 0.5s;
}

.stick:nth-child(even) {
  background: linear-gradient(to bottom, transparent, var(--secondary-color), transparent);
  animation-delay: 1s;
}

@keyframes pulseHeight {
  0% { transform: scaleY(0.8); opacity: 0.5; }
  100% { transform: scaleY(1.2); opacity: 1; }
}
</file>

<file path="src/app/components/sticks-background/sticks-background.html">
<div class="stick-repeat">
  <div class="stick"></div>
  <div class="stick"></div>
  <div class="stick"></div>
  <div class="stick"></div>
  <div class="stick"></div>
</div>
</file>

<file path="src/app/components/sticks-background/sticks-background.spec.ts">
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SticksBackground } from './sticks-background';

describe('SticksBackground', () => {
  let component: SticksBackground;
  let fixture: ComponentFixture<SticksBackground>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SticksBackground],
    }).compileComponents();

    fixture = TestBed.createComponent(SticksBackground);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
</file>

<file path="src/app/components/sticks-background/sticks-background.ts">
import { Component } from '@angular/core';

@Component({
  selector: 'app-sticks-background',
  imports: [],
  templateUrl: './sticks-background.html',
  styleUrl: './sticks-background.css',
})
export class SticksBackground {}
</file>

<file path="src/app/components/ui/button/button.css">
.highlight-btn {
  position: relative;
  overflow: hidden;

  padding: .9rem 2rem;

  border-radius: 10px;

  cursor: pointer;

  font-size: 1rem;
  font-weight: 600;

  transition:
    transform .3s ease,
    box-shadow .3s ease,
    background-color .3s ease,
    color .3s ease;

  isolation: isolate;
}

.highlight-btn:hover {
  transform: translateY(-4px);

  box-shadow:
    0 10px 25px rgba(0,0,0,.2);
}

.highlight-btn::before {
  content: "";

  position: absolute;

  top: 0;
  left: -120%;

  width: 40%;
  height: 100%;

  background: linear-gradient(
    to right,
    transparent,
    rgba(255,255,255,.45),
    transparent
  );

  transform: skewX(-25deg);

  z-index: -1;

  animation: autoShimmer 1.2s ease 1s;
}

.highlight-btn:hover::before {
  animation: hoverShimmer .8s ease;
}

.btn-primary {
  background: var(--accent-color);
  border: 2px solid var(--accent-color);
  color: white;
}

.btn-primary:hover {
  background: transparent;
  color: var(--accent-color);
}

.btn-secondary {
  background: transparent;
  border: 2px solid var(--text-color);
  color: var(--text-color);
}

.btn-secondary:hover {
  background: var(--text-color);
  color: var(--bg-color);
}

@keyframes autoShimmer {
  from {
    left: -120%;
  }

  to {
    left: 150%;
  }
}

@keyframes hoverShimmer {
  from {
    left: -120%;
  }

  to {
    left: 150%;
  }
}
</file>

<file path="src/app/components/ui/button/button.html">
<button
  type="button"
  class="highlight-btn"
  [class.btn-primary]="variant === 'primary'"
  [class.btn-secondary]="variant === 'secondary'"
>
  <ng-content />
</button>
</file>

<file path="src/app/components/ui/button/button.spec.ts">
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Button } from './button';

describe('Button', () => {
  let component: Button;
  let fixture: ComponentFixture<Button>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Button],
    }).compileComponents();

    fixture = TestBed.createComponent(Button);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
</file>

<file path="src/app/components/ui/button/button.ts">
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-button',
  standalone: true,
  templateUrl: './button.html',
  styleUrl: './button.css'
})
export class ButtonComponent {
  @Input() variant: 'primary' | 'secondary' = 'primary';
}
</file>

<file path="src/app/components/ui/logo/logo.css">
.logo-container {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}

.abstract-logo {
  width: 30px;
  height: 30px;
  border: 3px solid var(--accent-color);
  /* border-radius: 8px 8px 20px 8px; */
  display: flex;
  justify-content: center;
  align-items: center;
  /* L'animation continue de base (rotation lente) */
  animation: continuousSpin 10s linear infinite;
  transition: all 0.3s ease;
}

/* Au survol : la rotation s'accélère et on ajoute un effet néon */
.logo-container:hover .abstract-logo {
  animation: continuousSpin 2s linear infinite;
  box-shadow: 0 0 12px var(--accent-color), inset 0 0 5px var(--accent-color);
  border-color: var(--accent-color);
}

.abstract-logo .dot {
  width: 6px;
  height: 6px;
  background-color: var(--text-color);
  border-radius: 50%;
  /* L'animation continue du point central (respiration) */
  animation: dotPulse 2s ease-in-out infinite;
  transition: all 0.3s ease;
}

/* Au survol : le point prend la couleur orange/accent */
.logo-container:hover .dot {
  background-color: var(--accent-color);
}

.logo-text {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-color);
  letter-spacing: -1px;
  transition: color 0.3s ease;
}

.logo-container:hover .logo-text {
  color: var(--accent-color);
}

@keyframes continuousSpin {
  0% { transform: rotate(45deg); }
  100% { transform: rotate(405deg); }
}

/* Effet de respiration/pulsation sur le point central */
@keyframes dotPulse {
  0%, 100% {
    transform: scale(1);
    box-shadow: 0 0 0 transparent;
  }
  50% {
    transform: scale(1.4);
    box-shadow: 0 0 8px var(--text-color);
  }
}
</file>

<file path="src/app/components/ui/logo/logo.html">
<div class="logo-container">
  <div class="abstract-logo">
    <span class="dot"></span>
  </div>
  <span class="logo-text">Djibrila.</span>
</div>
</file>

<file path="src/app/components/ui/logo/logo.spec.ts">
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Logo } from './logo';

describe('Logo', () => {
  let component: Logo;
  let fixture: ComponentFixture<Logo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Logo],
    }).compileComponents();

    fixture = TestBed.createComponent(Logo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
</file>

<file path="src/app/components/ui/logo/logo.ts">
import { Component } from '@angular/core';

@Component({
  selector: 'app-logo',
  imports: [],
  templateUrl: './logo.html',
  styleUrl: './logo.css',
})
export class Logo {}
</file>

<file path="src/app/app.css">

</file>

<file path="src/app/app.routes.ts">
import { Routes } from '@angular/router';

export const routes: Routes = [];
</file>

<file path=".editorconfig">
# Editor configuration, see https://editorconfig.org
root = true

[*]
charset = utf-8
indent_style = space
indent_size = 2
insert_final_newline = true
trim_trailing_whitespace = true

[*.ts]
quote_type = single
ij_typescript_use_double_quotes = false

[*.md]
max_line_length = off
trim_trailing_whitespace = false
</file>

<file path=".gitignore">
# See https://docs.github.com/get-started/getting-started-with-git/ignoring-files for more about ignoring files.

# Compiled output
/dist
/tmp
/out-tsc
/bazel-out

# Node
/node_modules
npm-debug.log
yarn-error.log

# IDEs and editors
.idea/
.project
.classpath
.c9/
*.launch
.settings/
*.sublime-workspace

# Visual Studio Code
.vscode/*
!.vscode/settings.json
!.vscode/tasks.json
!.vscode/launch.json
!.vscode/extensions.json
!.vscode/mcp.json
.history/*

# Miscellaneous
/.angular/cache
.sass-cache/
/connect.lock
/coverage
/libpeerconnection.log
testem.log
/typings
__screenshots__/

# System files
.DS_Store
Thumbs.db
</file>

<file path=".prettierrc">
{
  "printWidth": 100,
  "singleQuote": true,
  "overrides": [
    {
      "files": "*.html",
      "options": {
        "parser": "angular"
      }
    }
  ]
}
</file>

<file path="tsconfig.json">
/* To learn more about Typescript configuration file: https://www.typescriptlang.org/docs/handbook/tsconfig-json.html. */
/* To learn more about Angular compiler options: https://angular.dev/reference/configs/angular-compiler-options. */
{
  "compileOnSave": false,
  "compilerOptions": {
    "noImplicitOverride": true,
    "noPropertyAccessFromIndexSignature": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "skipLibCheck": true,
    "isolatedModules": true,
    "experimentalDecorators": true,
    "importHelpers": true,
    "target": "ES2022",
    "module": "preserve"
  },
  "angularCompilerOptions": {
    "enableI18nLegacyMessageIdFormat": false,
    "strictInjectionParameters": true,
    "strictInputAccessModifiers": true
  },
  "files": [],
  "references": [
    {
      "path": "./tsconfig.app.json"
    },
    {
      "path": "./tsconfig.spec.json"
    }
  ]
}
</file>

<file path="src/app/components/certifications-list/certifications-list.css">
/* --- ENCAPSULATION ANTI-OVERFLOW --- */
.certs-wrapper {
  width: 100%; min-height: 100vh;
  background-color: var(--accent-color);
  color: var(--bg-color);
  position: relative; z-index: 10;
  padding: 8rem 0; overflow-x: hidden;
  transition: z-index 0s 0.4s; /* Sync parfait avec la fermeture */
}

.certs-wrapper.modal-active { z-index: 9999; transition: z-index 0s; }
.certs-container { max-width: 1400px; margin: 0 auto; padding: 0 5rem; }

/* --- HEADER --- */
.certs-header { margin-bottom: 5rem; }
.section-title { font-size: 3.5rem; font-weight: 900; letter-spacing: -1px; display: flex; align-items: center; gap: 1rem; color: var(--bg-color); }
.accent-slash { opacity: 0.5; }
.section-subtitle { font-family: 'Roboto Mono', monospace; font-size: 0.95rem; opacity: 0.8; margin-top: 1rem; }

.animate-title { opacity: 0; transform: translateY(20px); transition: all 0.8s ease; }
.certs-wrapper.is-visible .animate-title { opacity: 1; transform: translateY(0); }

/* --- GRILLE --- */
.certs-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 2rem; }

/* --- CARTES (Design Pro) --- */
.cert-card {
  background-color: var(--bg-color);
  color: var(--text-color);
  border: 1px solid rgba(255, 255, 255, 0.05);
  display: flex; flex-direction: column;
  height: 400px; cursor: pointer;
  overflow: hidden; position: relative;
  opacity: 0; transform: translateY(30px);
  transition: opacity 0.6s ease, transform 0.6s ease, box-shadow 0.3s ease, border-color 0.3s ease;
}

.certs-wrapper.is-visible .cert-card { opacity: 1; transform: translateY(0); }

/* --- IMAGE --- */
.cert-image-wrapper {
  width: 100%; height: 200px; position: relative; overflow: hidden;
  background-color: #111; border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.cert-image { width: 100%; height: 100%; object-fit: cover; filter: grayscale(30%); transition: transform 0.5s ease; }
.image-overlay { position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); z-index: 2; transition: opacity 0.4s ease; }

/* --- CONTENU --- */
.cert-content { padding: 2rem; display: flex; flex-direction: column; flex-grow: 1; z-index: 5; }
.cert-top-bar { display: flex; justify-content: space-between; align-items: center; font-family: 'Roboto Mono', monospace; margin-bottom: 1rem; }
.cert-id { font-size: 0.9rem; font-weight: 800; color: var(--accent-color); transition: color 0.3s; }
.cert-status { font-size: 0.65rem; padding: 0.2rem 0.5rem; border: 1px solid rgba(255,255,255,0.1); border-radius: 4px; letter-spacing: 1px; }

.cert-title { font-size: 1.2rem; font-weight: 800; line-height: 1.3; text-transform: uppercase; margin-bottom: 0.5rem; }
.cert-footer { display: flex; justify-content: space-between; align-items: flex-end; margin-top: auto; border-top: 1px solid rgba(255,255,255,0.05); padding-top: 1rem;}

/* --- CODE BARRE (Subtil & Pro) --- */
.cyber-barcode {
  width: 60px; height: 16px;
  background-image: repeating-linear-gradient(90deg, var(--text-color) 0, var(--text-color) 2px, transparent 2px, transparent 4px, var(--text-color) 4px, var(--text-color) 5px, transparent 5px, transparent 8px);
  opacity: 0.15; transition: opacity 0.3s ease; position: relative; overflow: hidden;
}
/* Le balayage qui n'apparaît qu'au survol */
.cyber-barcode::after {
  content: ''; position: absolute; top: 0; left: -20px; width: 10px; height: 100%;
  background: var(--accent-color); opacity: 0; transition: opacity 0.3s ease;
}

.view-details { font-family: 'Roboto Mono', monospace; font-size: 0.85rem; font-weight: 700; display: flex; align-items: center; gap: 0.5rem; transition: color 0.3s;}
.arrow { transition: transform 0.3s ease; color: var(--text-color); opacity: 0.5; }

/* --- SURVOL (HOVER) : Élégance et Retenue --- */
.cert-card:hover {
  transform: translateY(-5px); /* Juste une légère élévation */
  border-color: rgba(255, 255, 255, 0.2);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.3); /* Ombre douce, pas agressive */
}
.cert-card:hover .cert-image { transform: scale(1.05); filter: grayscale(0%); }
.cert-card:hover .image-overlay { opacity: 0.1; }
.cert-card:hover .cyber-barcode { opacity: 0.5; }
.cert-card:hover .cyber-barcode::after { opacity: 0.8; animation: scan 1.5s ease-in-out infinite alternate; }
.cert-card:hover .view-details { color: var(--accent-color); }
.cert-card:hover .arrow { transform: translateX(4px); opacity: 1; color: var(--accent-color); }

@keyframes scan { 0% { left: -20px; } 100% { left: 100%; } }

/* --- MODAL / DRAWER (Fluide et Sans Bug) --- */
.drawer-overlay {
  position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
  background-color: rgba(0, 0, 0, 0.7); backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px);
  opacity: 0; visibility: hidden; transition: opacity 0.4s ease, visibility 0.4s ease;
}
.drawer-overlay.active { opacity: 1; visibility: visible; }

.drawer-panel {
  position: fixed; top: 0; right: -100%;
  width: 100%; max-width: 500px; height: 100vh;
  background-color: var(--bg-color); color: var(--text-color);
  padding: 3rem; display: flex; flex-direction: column;
  border-left: 1px solid rgba(255,255,255,0.05);
  /* Sortie fluide */
  transition: right 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
  overflow-y: auto;
}
.drawer-panel.active { right: 0; }

.drawer-header { margin-bottom: 2rem; border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 1.5rem; position: relative; }
.drawer-meta { display: flex; flex-direction: column; font-family: 'Roboto Mono', monospace; font-size: 0.8rem; opacity: 0.6; margin-bottom: 1rem; }
.drawer-id { color: var(--accent-color); font-weight: 800; font-size: 0.9rem; opacity: 1;}
.drawer-header h2 { font-size: 1.8rem; font-weight: 900; line-height: 1.2; text-transform: uppercase; padding-right: 2rem; }

.close-btn { position: absolute; top: 0; right: 0; background: none; border: none; color: var(--text-color); cursor: pointer; opacity: 0.5; transition: all 0.3s ease; }
.close-btn:hover { opacity: 1; color: var(--accent-color); transform: rotate(90deg); }

.drawer-image-preview { width: 100%; margin-bottom: 1.5rem; border: 1px solid rgba(255,255,255,0.05); }
.drawer-image-preview img { width: 100%; display: block; }

.status-indicator { display: flex; align-items: center; gap: 0.5rem; font-family: 'Roboto Mono', monospace; font-size: 0.75rem; color: #4ade80; margin-bottom: 2rem; }
.pulse-dot { width: 6px; height: 6px; background-color: #4ade80; border-radius: 50%; opacity: 0.8; }

.drawer-body h4 { font-family: 'Roboto Mono', monospace; font-size: 0.85rem; opacity: 0.5; margin-bottom: 1rem; }

.skills-list { list-style: none; display: flex; flex-direction: column; gap: 0.8rem; }
.skills-list li {
  font-family: 'Roboto Mono', monospace; font-size: 0.9rem; display: flex; align-items: flex-start; gap: 0.8rem;
  padding-bottom: 0.8rem; border-bottom: 1px solid rgba(255,255,255,0.02);
  /* Animation d'entrée douce */
  opacity: 0; transform: translateX(10px); transition: all 0.4s ease; transition-delay: 0.2s;
}

.drawer-panel.active .skills-list li { opacity: 1; transform: translateX(0); }
.list-bullet { color: var(--accent-color); font-weight: 900; }

/* --- RESPONSIVE MOBILE --- */
@media screen and (max-width: 768px) {
  .certs-container { padding: 0 2rem; }
  .section-title { font-size: 2rem; }
  .certs-grid { grid-template-columns: 1fr; }
  .drawer-panel { padding: 2rem; max-width: 100vw; }
  .drawer-header h2 { font-size: 1.5rem; }
}
</file>

<file path="src/app/components/certifications-list/certifications-list.html">
<section id="certs-list" class="certs-wrapper" [class.is-visible]="isVisible" [class.modal-active]="selectedCert">

  <div class="certs-container">

    <header class="certs-header animate-title">
      <h2 class="section-title"><span class="accent-slash">/</span> VERIFIED_CREDENTIALS</h2>
      <p class="section-subtitle">Cryptographically verified achievements and technical validations.</p>
    </header>

    <div class="certs-grid">
      <article class="cert-card"
               *ngFor="let cert of certifications; let i = index"
               [style.transition-delay]="(i * 0.1) + 's'"
               (click)="openDetails(cert)">

        <div class="cert-image-wrapper">
          <div class="image-overlay"></div>
          <img [src]="cert.imageUrl" [alt]="cert.title" class="cert-image" loading="lazy">
        </div>

        <div class="cert-content">
          <div class="cert-top-bar">
            <span class="cert-id">[{{ cert.id }}]</span>
            <span class="cert-status">VALIDATED</span>
          </div>

          <h3 class="cert-title">{{ cert.title }}</h3>

          <div class="cert-footer">
            <div class="cyber-barcode"></div>
            <span class="view-details">INSPECT_DATA <span class="arrow">→</span></span>
          </div>
        </div>

      </article>
    </div>

  </div>

  <div class="drawer-overlay" [class.active]="isDrawerOpen" (click)="closeDetails()" *ngIf="selectedCert">
    <div class="drawer-panel" [class.active]="isDrawerOpen" (click)="$event.stopPropagation()">

      <header class="drawer-header">
        <div class="drawer-meta">
          <span class="drawer-id">ID // {{ selectedCert.id }}</span>
          <span class="drawer-issuer">AUTH // {{ selectedCert.issuer }}</span>
        </div>
        <h2>{{ selectedCert.title }}</h2>

        <button class="close-btn" (click)="closeDetails()" aria-label="Fermer">
          <svg viewBox="0 0 24 24" width="28" height="28" stroke="currentColor" stroke-width="2" fill="none">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </header>

      <div class="drawer-body">
        <div class="drawer-image-preview">
            <img [src]="selectedCert.imageUrl" [alt]="selectedCert.title">
        </div>

        <div class="status-indicator">
          <span class="pulse-dot"></span> STATUS: ACTIVE & VERIFIED
        </div>

        <h4>// SKILLS_VALIDATED_</h4>
        <ul class="skills-list">
          <li *ngFor="let spec of selectedCert.specifications">
            <span class="list-bullet">></span> {{ spec }}
          </li>
        </ul>
      </div>

    </div>
  </div>

</section>
</file>

<file path="src/app/components/certifications-list/certifications-list.ts">
import { Component, ElementRef, HostListener, Inject, PLATFORM_ID, OnDestroy, Renderer2 } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';

interface Certification {
  id: string;
  title: string;
  issuer: string;
  imageUrl: string;
  specifications: string[];
}

@Component({
  selector: 'app-certifications-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './certifications-list.html',
  styleUrl: './certifications-list.css'
})
export class CertificationsListComponent implements OnDestroy {
  isVisible = false;
  selectedCert: Certification | null = null;
  isDrawerOpen = false;

  private isBrowser: boolean;
  private closeTimeout: any;

  certifications: Certification[] = [
    { id: '01', title: 'Legacy Responsive Web Design V8', issuer: 'freeCodeCamp', imageUrl: '/certifications/cert1.png', specifications: ['HTML5 Semantic Architecture', 'CSS3 Flexbox & CSS Grid', 'Responsive Media Queries', 'Web Accessibility (a11y)'] },
    { id: '02', title: 'Data Visualization V8', issuer: 'freeCodeCamp', imageUrl: '/certifications/cert2.png', specifications: ['D3.js Data Binding & SVGs', 'JSON/API Data Fetching', 'Dynamic Scales & Axes', 'Interactive Tooltips & Mappings'] },
    { id: '03', title: 'Front-End Development Libraries V8', issuer: 'freeCodeCamp', imageUrl: '/certifications/cert3.png', specifications: ['React Component Architecture', 'State Management (Redux)', 'Bootstrap & CSS Frameworks', 'Sass/SCSS Preprocessing'] },
    { id: '04', title: 'JavaScript Algorithms & Data Structures V8', issuer: 'freeCodeCamp', imageUrl: '/certifications/cert4.png', specifications: ['ES6+ Syntax & Features', 'Object-Oriented Programming (OOP)', 'Algorithmic Problem Solving', 'Functional Programming'] }
  ];

  constructor(
    private el: ElementRef,
    private renderer: Renderer2, // Bonne pratique Angular pour manipuler le DOM
    @Inject(PLATFORM_ID) platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    if (!this.isBrowser || this.isVisible) return;
    const rect = this.el.nativeElement.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.85) {
      this.isVisible = true;
    }
  }

  openDetails(cert: Certification) {
    clearTimeout(this.closeTimeout);
    this.selectedCert = cert;

    if (this.isBrowser) {
      this.renderer.setStyle(document.body, 'overflow', 'hidden');
    }

    // Délai minimal pour déclencher la transition CSS après la création du DOM
    setTimeout(() => this.isDrawerOpen = true, 10);
  }

  closeDetails() {
    this.isDrawerOpen = false;

    if (this.isBrowser) {
      this.renderer.removeStyle(document.body, 'overflow');
    }

    // Attente de la fin de l'animation CSS (400ms) avant destruction du composant
    this.closeTimeout = setTimeout(() => this.selectedCert = null, 400);
  }

  ngOnDestroy() {
    if (this.isBrowser) {
      this.renderer.removeStyle(document.body, 'overflow');
    }
    clearTimeout(this.closeTimeout);
  }
}
</file>

<file path="src/app/components/contact/contact.ts">
import { Component, ElementRef, HostListener, Inject, PLATFORM_ID, OnDestroy } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { AuroraBackgroundComponent } from "../aurora-background/aurora-background";

@Component({
  selector: 'app-contact-section',
  standalone: true,
  imports: [CommonModule, FormsModule, AuroraBackgroundComponent],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class ContactComponent implements OnDestroy {
  isVisible = false;
  private isBrowser: boolean;

  formData = {
    name: '',
    email: '',
    message: ''
  };

  isSubmitting = false;
  isSuccess = false;

  constructor(
    private el: ElementRef,
    @Inject(PLATFORM_ID) platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    if (!this.isBrowser || this.isVisible) return;
    const rect = this.el.nativeElement.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.75) {
      this.isVisible = true;
    }
  }

  onSubmit(form: NgForm) {
    // 1. VÉRIFICATION STRICTE : Si invalide, on marque tout en rouge
    if (form.invalid) {
      Object.values(form.controls).forEach(control => {
        control.markAsTouched();
      });
      return;
    }

    this.isSubmitting = true;

    // 2. COMPILATION DES DONNÉES
    // On encode le texte pour que les espaces et retours à la ligne soient acceptés par l'URL
    const emailTo = 'iabba1374@gmail.com';
    const subject = encodeURIComponent(`Nouvelle connexion de ${this.formData.name} depuis le Portfolio`);
    const body = encodeURIComponent(

      `Identité : ${this.formData.name}\n` +
      `Contact : ${this.formData.email}\n\n` +
      `Message :\n${this.formData.message}\n\n`
    );

    // 3. SIMULATION UX : Petit temps de "calcul" pour l'effet Tech
    setTimeout(() => {
      this.isSubmitting = false;
      this.isSuccess = true;

      // 4. REDIRECTION VERS L'APPLICATION MAIL NATIVE
      if (this.isBrowser) {
        window.location.href = `mailto:${emailTo}?subject=${subject}&body=${body}`;
      }

      // On nettoie le formulaire en arrière-plan
      form.resetForm();
    }, 1500);
  }

  resetForm() {
    this.isSuccess = false;
  }

  ngOnDestroy() {}
}
</file>

<file path="src/app/components/hero-section/hero-section.html">
<header id="hero" class="hero-container" aria-label="Présentation de Djibrila Ibrahim" [class.is-visible]="isVisible">

  <div class="digital-grid"></div>
  <app-aurora-background></app-aurora-background>
  <app-sticks-background></app-sticks-background>

  <section class="left-content-header" aria-labelledby="hero-title">
    <div class="title">
      <span class="welcome-badge animate-item delay-1" role="text">Hello, I am</span>
      <h1 id="hero-title" class="animate-item delay-2">Djibrila Ibrahim</h1>
      <h2 class="main-subtitle animate-item delay-3">Full-Stack Software Engineer & UI/UX Designer</h2>
      <p class="short-bio animate-item delay-4">
        I architect and build scalable web applications, robust backend systems, and craft exceptional, user-centric interfaces. Passionate about modern JavaScript ecosystems and high-performance digital solutions.
      </p>
    </div>

    <nav class="buttons animate-item delay-5" aria-label="Liens d'action principaux">
      <a href="#contact" class="btn-primary highlight-btn" aria-label="Télécharger le CV">
        Contact me
      </a>
      <a href="#projects" class="btn-secondary highlight-btn" aria-label="Voir les projets récents">
        Explore My Work
      </a>
    </nav>
  </section>

  <aside class="right-content-header animate-item delay-6" aria-hidden="true">
    <div class="image-3d-wrapper">

      <picture>
        <source srcset="/img/me-dark.png" media="(prefers-color-scheme: dark)">
        <img src="/img/me-light.png" alt="Photo de profil de Djibrila Ibrahim" class="image-layer">
      </picture>

    </div>
  </aside>

</header>
</file>

<file path="src/app/components/navbar/navbar.css">
/* --- BASE NAVBAR --- */
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 80px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 5rem;
  z-index: 1000;
  background-color: transparent;
  transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1), background-color 0.3s ease, height 0.3s ease;
}

.navbar.scrolled {
  background-color: var(--glass-bg);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  height: 70px;
}

.navbar.hidden {
  transform: translateY(-100%);
  pointer-events: none; /* Empêche les clics involontaires quand masquée */
}

/* --- NAVIGATION DESKTOP --- */
.nav-content {
  display: flex;
  align-items: center;
  gap: 3rem;
}

.nav-links {
  display: flex;
  list-style: none;
  gap: 2.5rem;
  margin: 0;
  padding: 0;
}

.nav-links li {
  font-size: 1rem;
  font-weight: 500;
  color: var(--text-color);
  opacity: 0.7;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
}

.nav-links li:hover,
.nav-links li.active {
  opacity: 1;
  color: var(--accent-color);
}

/* Point actif sous le lien */
.nav-links li.active::after {
  content: '';
  position: absolute;
  bottom: -8px;
  left: 50%;
  transform: translateX(-50%);
  width: 6px;
  height: 6px;
  background-color: var(--accent-color);
  border-radius: 50%;
}

/* --- MENU MOBILE CRÉATIF --- */
.mobile-toggle {
  display: none;
  flex-direction: column;
  justify-content: center;
  align-items: flex-end; /* Asymétrie visuelle */
  gap: 6px;
  width: 45px;
  height: 45px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  cursor: pointer;
  z-index: 1001;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  transition: background-color 0.3s ease;
  padding: 0 10px;
}

.mobile-toggle:hover {
  background: rgba(255, 255, 255, 0.1);
}

.mobile-toggle span {
  height: 2px;
  background-color: var(--text-color);
  border-radius: 4px;
  transition: transform 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55), width 0.3s ease;
}

/* Ligne du haut pleine */
.mobile-toggle span:nth-child(1) {
  width: 100%;
}

/* Ligne du bas plus courte pour l'esthétique, pleine au survol */
.mobile-toggle span:nth-child(2) {
  width: 60%;
}

.mobile-toggle:hover span:nth-child(2) {
  width: 100%;
}

/* --- RESPONSIVE DESIGN --- */
@media screen and (max-width: 968px) {
  .navbar {
    padding: 0 2rem;
  }

  .mobile-toggle {
    display: flex;
  }

  /* Animation du bouton mobile en croix (X) */
  .mobile-toggle.active span:nth-child(1) {
    transform: translateY(4px) rotate(45deg);
  }
  .mobile-toggle.active span:nth-child(2) {
    width: 100%;
    transform: translateY(-4px) rotate(-45deg);
  }

  /* Affichage du menu en plein écran */
  .nav-content {
    position: fixed;
    top: 0;
    right: -100%;
    width: 100%;
    height: 100dvh; /* dvh = dynamique viewport height (mieux pour mobile) */
    background-color: var(--bg-color);
    flex-direction: column;
    justify-content: flex-start;
    align-items: center;
    gap: 2rem;
    padding-top: 120px;
    padding-bottom: 2rem;
    overflow-y: auto;
    transition: right 0.4s cubic-bezier(0.77, 0, 0.175, 1);
  }

  .nav-content.open {
    right: 0;
  }

  .nav-links {
    flex-direction: column;
    align-items: center;
    gap: 2.5rem;
  }

  .nav-links li {
    font-size: 1.5rem;
  }
}
</file>

<file path="src/app/components/navbar/navbar.html">
<nav class="navbar" [class.scrolled]="isScrolled" [class.hidden]="isNavbarHidden">
  <app-logo (click)="scrollTo('hero')" class="cursor-pointer"></app-logo>

  <button class="mobile-toggle" (click)="toggleMobileMenu()" [class.active]="isMobileMenuOpen" aria-label="Menu mobile">
    <span></span>
    <span></span>
  </button>

  <div class="nav-content" [class.open]="isMobileMenuOpen">
    <ul class="nav-links">
      <li [class.active]="activeSection === 'hero'" (click)="scrollTo('hero')">Home</li>
      <li [class.active]="activeSection === 'about'" (click)="scrollTo('about')">About</li>
      <li [class.active]="activeSection === 'projects'" (click)="scrollTo('projects')">Projects</li>
      <li [class.active]="activeSection === 'certs-list'" (click)="scrollTo('certs-list')">Certifications</li>
      <li [class.active]="activeSection === 'contact'" (click)="scrollTo('contact')">Contact</li>
    </ul>

    <div class="nav-action" (click)="scrollTo('contact')">
      <app-button variant="primary">Hire Me</app-button>
    </div>
  </div>
</nav>
</file>

<file path="src/app/components/navbar/navbar.ts">
import { Component, HostListener, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ButtonComponent } from "../ui/button/button";
import { Logo } from "../ui/logo/logo";

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css'],
  imports: [ButtonComponent, Logo]
})
export class NavbarComponent {
  isScrolled = false;
  isNavbarHidden = false;
  isMobileMenuOpen = false;
  activeSection = 'hero';

  private lastScrollY = 0;
  private isBrowser: boolean;

  // Liste complète des sections dans l'ordre d'apparition
  private sections = ['hero', 'about', 'projects', 'certifications-intro', 'certs-list', 'contact'];

  constructor(@Inject(PLATFORM_ID) platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    if (!this.isBrowser) return;

    const currentScrollY = window.scrollY;
    this.isScrolled = currentScrollY > 50;

    // SCROLL SPY DYNAMIQUE : Détecte la section actuellement à l'écran
    let current = 'hero';
    for (const section of this.sections) {
      const element = document.getElementById(section);
      if (element) {
        const rect = element.getBoundingClientRect();
        // Si le haut de la section a dépassé le tiers supérieur de l'écran
        if (rect.top <= window.innerHeight / 3) {
          current = section;
        }
      }
    }

    // Le Zoom Intro et la Liste des certifications allument le même onglet
    this.activeSection = (current === 'certifications-intro' || current === 'certs-list') ? 'certs-list' : current;

    // MASQUAGE INTELLIGENT DE LA NAVBAR
    if (current === 'certifications-intro') {
      this.isNavbarHidden = true; // Cachée pendant l'animation de grand zoom
    } else if (currentScrollY > this.lastScrollY && currentScrollY > 100) {
      this.isNavbarHidden = true; // Scroll vers le bas = on cache
      this.closeMobileMenu();
    } else {
      this.isNavbarHidden = false; // Scroll vers le haut = on affiche
    }

    this.lastScrollY = currentScrollY;
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  closeMobileMenu() {
    this.isMobileMenuOpen = false;
  }

  scrollTo(section: string) {
    // Si on clique sur Certifications, on envoie vers le zoom intro
    const targetSection = section === 'certs-list' ? 'certifications-intro' : section;

    this.activeSection = section;
    this.closeMobileMenu(); // Ferme le menu mobile automatiquement si ouvert

    const element = document.getElementById(targetSection);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
</file>

<file path="src/app/app.config.server.ts">
import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';
import { provideServerRendering, withRoutes } from '@angular/ssr';
import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';

const serverConfig: ApplicationConfig = {
  providers: [provideServerRendering(withRoutes(serverRoutes))],
};

export const config = mergeApplicationConfig(appConfig, serverConfig);
</file>

<file path="src/app/app.config.ts">
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideClientHydration(),
  ],
};
</file>

<file path="src/app/app.routes.server.ts">
import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
</file>

<file path="src/main.server.ts">
import { BootstrapContext, bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { config } from './app/app.config.server';

const bootstrap = (context: BootstrapContext) => bootstrapApplication(App, config, context);

export default bootstrap;
</file>

<file path="src/main.ts">
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
</file>

<file path="src/server.ts">
import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import { join } from 'node:path';

const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
const angularApp = new AngularNodeAppEngine();

/**
 * Example Express Rest API endpoints can be defined here.
 * Uncomment and define endpoints as necessary.
 *
 * Example:
 * ```ts
 * app.get('/api/{*splat}', (req, res) => {
 *   // Handle API request
 * });
 * ```
 */

/**
 * Serve static files from /browser
 */
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

/**
 * Handle all other requests by rendering the Angular application.
 */
app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) => (response ? writeResponseToNodeResponse(response, res) : next()))
    .catch(next);
});

/**
 * Start the server if this module is the main entry point, or it is ran via PM2.
 * The server listens on the port defined by the `PORT` environment variable, or defaults to 4000.
 */
if (isMainModule(import.meta.url) || process.env['pm_id']) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, (error) => {
    if (error) {
      throw error;
    }

    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

/**
 * Request handler used by the Angular CLI (for dev-server and during build) or Firebase Cloud Functions.
 */
export const reqHandler = createNodeRequestHandler(app);
</file>

<file path="src/styles.css">
@import url('https://fonts.googleapis.com/css2?family=Roboto+Mono:ital,wght@0,100..700;1,100..700&display=swap');

:root {
  color-scheme: light dark;
  --bg-color: light-dark(#ffffff, #0c0c0c);
  --text-color: light-dark(#1a1a1a, #ffffff);
  --accent-color: light-dark(#ff5e00, #ff5e00);
  --secondary-color: light-dark(#0051ff, #3b82f6);
  --neon-pink: light-dark(#ff00ea, #ff00ea);
  --glass-bg: light-dark(rgba(255, 255, 255, 0.75), rgba(12, 12, 12, 0.75));

  /* --- C'est ici que la magie opère ! --- */
  /* Ton image devient DYNAMIQUE, comme le reste des variables */
  --profile-img: light-dark(url('/assets/img/me-light.png'), url('/assets/img/me-dark.png'));
}

/* Nous n'avons plus besoin des définitions spécifiques dans .dark et .light
   car tout est géré automatiquement par le navigateur grâce à light-dark() */

*, *::after, *::before {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  font-family: "Roboto Mono", monospace;
}

body {
  background-color: var(--bg-color);
  color: var(--text-color);
  transition: background-color 0.3s ease;
  overflow-x: hidden;
}
</file>

<file path="angular.json">
{
  "$schema": "./node_modules/@angular/cli/lib/config/schema.json",
  "version": 1,
  "cli": {
    "packageManager": "npm",
    "analytics": "c2c0c902-1c2d-4419-bcab-1fa357ffac6b"
  },
  "newProjectRoot": "projects",
  "projects": {
    "n": {
      "projectType": "application",
      "schematics": {},
      "root": "",
      "sourceRoot": "src",
      "prefix": "app",
      "architect": {
        "build": {
          "builder": "@angular/build:application",
          "options": {
            "browser": "src/main.ts",
            "tsConfig": "tsconfig.app.json",
            "assets": [
              {
                "glob": "**/*",
                "input": "public"
              }
            ],
            "styles": ["src/styles.css"],
            "server": "src/main.server.ts",
            "outputMode": "server",
            "security": {
              "allowedHosts": []
            },
            "ssr": {
              "entry": "src/server.ts"
            }
          },
          "configurations": {
            "production": {
              "budgets": [
                {
                  "type": "initial",
                  "maximumWarning": "500kB",
                  "maximumError": "1MB"
                },
                {
                  "type": "anyComponentStyle",
                  "maximumWarning": "4kB",
                  "maximumError": "8kB"
                }
              ],
              "outputHashing": "all"
            },
            "development": {
              "optimization": false,
              "extractLicenses": false,
              "sourceMap": true
            }
          },
          "defaultConfiguration": "production"
        },
        "serve": {
          "builder": "@angular/build:dev-server",
          "configurations": {
            "production": {
              "buildTarget": "n:build:production"
            },
            "development": {
              "buildTarget": "n:build:development"
            }
          },
          "defaultConfiguration": "development"
        },
        "test": {
          "builder": "@angular/build:unit-test"
        }
      }
    }
  }
}
</file>

<file path="package.json">
{
  "name": "n",
  "version": "0.0.0",
  "scripts": {
    "ng": "ng",
    "start": "ng serve",
    "build": "ng build",
    "watch": "ng build --watch --configuration development",
    "test": "ng test",
    "serve:ssr:n": "node dist/n/server/server.mjs"
  },
  "private": true,
  "packageManager": "npm@11.6.2",
  "dependencies": {
    "@angular/animations": "^22.0.1",
    "@angular/common": "^22.0.0",
    "@angular/compiler": "^22.0.0",
    "@angular/core": "^22.0.0",
    "@angular/forms": "^22.0.0",
    "@angular/platform-browser": "^22.0.0",
    "@angular/platform-server": "^22.0.0",
    "@angular/router": "^22.0.0",
    "@angular/ssr": "^22.0.1",
    "express": "^5.1.0",
    "rxjs": "~7.8.0",
    "three": "^0.184.0",
    "tslib": "^2.3.0"
  },
  "devDependencies": {
    "@angular/build": "^22.0.1",
    "@angular/cli": "^22.0.1",
    "@angular/compiler-cli": "^22.0.0",
    "@types/express": "^5.0.1",
    "@types/node": "^20.17.19",
    "@types/three": "^0.184.1",
    "jsdom": "^28.0.0",
    "prettier": "^3.8.1",
    "typescript": "~6.0.2",
    "vitest": "^4.0.8"
  }
}
</file>

<file path="tsconfig.app.json">
/* To learn more about Typescript configuration file: https://www.typescriptlang.org/docs/handbook/tsconfig-json.html. */
/* To learn more about Angular compiler options: https://angular.dev/reference/configs/angular-compiler-options. */
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "outDir": "./out-tsc/app",
    "types": ["node"]
  },
  "include": ["src/**/*.ts"],
  "exclude": ["src/**/*.spec.ts"]
}
</file>

<file path="tsconfig.spec.json">
/* To learn more about Typescript configuration file: https://www.typescriptlang.org/docs/handbook/tsconfig-json.html. */
/* To learn more about Angular compiler options: https://angular.dev/reference/configs/angular-compiler-options. */
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "outDir": "./out-tsc/spec",
    "types": ["vitest/globals"]
  },
  "include": ["src/**/*.d.ts", "src/**/*.spec.ts"]
}
</file>

<file path="src/app/app.html">
<app-navbar></app-navbar>
<app-hero-section></app-hero-section>
<app-about-section></app-about-section>
<app-projects-section></app-projects-section>

<app-certifications-intro></app-certifications-intro>
<app-certifications-list></app-certifications-list>
<app-contact-section></app-contact-section>
</file>

<file path="src/app/app.ts">
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeroSection } from "./components/hero-section/hero-section";
import { NavbarComponent } from "./components/navbar/navbar";
import { AboutSectionComponent } from "./components/about-section/about-section";
import { ProjectsSectionComponent } from './components/projects-section/projects-section';
import { CertificationsListComponent } from "./components/certifications-list/certifications-list";
import { CertificationsIntroComponent } from './components/certifications-intro/certifications-intro';
import { AuroraBackgroundComponent } from "./components/aurora-background/aurora-background";
import { ContactComponent } from "./components/contact/contact";

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [HeroSection, NavbarComponent, AboutSectionComponent, ProjectsSectionComponent, CertificationsIntroComponent, CertificationsListComponent, ContactComponent],
})
export class App {
  protected readonly title = signal('Abba portefolio web developer');
}
</file>

<file path="src/index.html">
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Abba portefolio web developer</title>
    <base href="/" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="icon" type="image/x-icon" href="favicon.ico" />
  </head>
  <body>
    <app-root></app-root>
  </body>
</html>
</file>

<file path="README.md">
# 🚀 Digital Portfolio - Djibrila Ibrahim (Abba)

Welcome to the repository of my interactive portfolio. This project is a **Single Page Application (SPA)** built with Angular, designed to showcase my skills as a **Full-Stack Web Developer** through an immersive, minimalist user experience.

---

## 🛠️ Tech Stack

* **Framework:** [Angular (Standalone Components)](https://angular.dev/)
* **Language:** TypeScript
* **Styling:** CSS3 / Native Animations (Custom keyframes)
* **Performance:** GPU Acceleration (`translateZ(0)`, `will-change`), RequestAnimationFrame.
* **Deployment:** [Vercel / Netlify / Firebase - *To be completed*]

---

## 💡 Technical Highlights

This portfolio is not just a static page; it integrates advanced DOM manipulation mechanics:

* **Pin-to-Scroll Logic:** Implementation of a continuous zoom effect on the "CERTIFICATIONS" text using mathematical calculations (`LERP`) and precise scroll-state management to temporarily pin the section.
* **GPU Performance:** Intensive use of hardware acceleration to prevent "stuttering" during heavy animations.
* **Responsive "Brutalist" Architecture:** Adaptive design handling complex display constraints (overflow, scrollbars) on mobile using `contain: paint layout` and `overscroll-behavior`.
* **Dynamic Scroll-Spy:** An intelligent navbar that detects the active section and smartly hides/shows itself during the zoom effect to maintain immersion.
* **Reusable Components:** Architecture based on isolated Angular components (Navbar, Projects, Certifications) ensuring maintainability and scalability.

---

## 🚀 Installation & Launch

Prerequisites: `Node.js` and `@angular/cli` installed.

1. **Clone the repository:**
```bash
git clone [YOUR_REPO_URL]
cd [FOLDER_NAME]

```


2. **Install dependencies:**
```bash
npm install

```


3. **Start the development server:**
```bash
ng serve

```


4. **Access the application:**
Open [http://localhost:4200](https://www.google.com/search?q=http://localhost:4200) in your browser.

---

## 📁 Project Structure

```text
src/app/
├── components/
│   ├── navbar/         # Navigation with Scroll Spy & Glassmorphism
│   ├── certifications/ # Zoom mechanics + Interactive List
│   ├── projects/       # 3D Parallax project grid
│   └── ui/             # Reusable components (Button, Logo, etc.)
├── assets/             # Static assets
└── styles/             # Global variables and CSS mixins

```

---

## 👨‍💻 Contact & Socials

* **Name:** Djibrila Ibrahim (Abba)
* **Role:** Full-Stack Web Developer
* **LinkedIn:** [\[Your LinkedIn Link\]](https://www.linkedin.com/in/djibril-ibrahim-1722993a4?utm_source=share_via&utm_content=profile&utm_medium=member_ios)
* **GitHub:** https://github.com/Abba-art
* **Mail:** iabba1374@gmail.com

---

## 📜 License

*This project is a personal creation. Any reproduction, even partial, is subject to authorization.*
</file>

</files>
