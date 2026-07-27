import { Component, signal, OnInit, Inject, Renderer2 } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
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
export class App implements OnInit {
  protected readonly title = signal('Abba portefolio web developer');

  constructor(
    private titleService: Title,
    private metaService: Meta,
    private renderer: Renderer2,
    @Inject(DOCUMENT) private document: Document
  ) {}

  ngOnInit(): void {
    // 5. Titre dynamique & Meta tags
    this.titleService.setTitle('Djibrila Ibrahim (Abba) | Full-Stack Software Developer');

    // 2. Open Graph & Twitter Cards
    this.metaService.addTags([
      { name: 'description', content: 'Portfolio interactif de Djibrila Ibrahim : Projets Full-Stack (ZEMO Mobility, ADC Academic, Automatisation), certifications et architecture logicielle.' },
      { property: 'og:title', content: 'Djibrila Ibrahim (Abba) | Full-Stack Software Developer' },
      { property: 'og:description', content: 'Portfolio interactif de Djibrila Ibrahim : Projets Full-Stack (ZEMO Mobility, ADC Academic, Automatisation), certifications et architecture logicielle.' },
      { property: 'og:image', content: 'https://djibrila-ibrahim.com/assets/img/abba-avatar.png' },
      { property: 'og:url', content: 'https://djibrila-ibrahim.com' },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: 'Djibrila Ibrahim (Abba) | Full-Stack Software Developer' },
      { name: 'twitter:description', content: 'Portfolio interactif de Djibrila Ibrahim : Projets Full-Stack (ZEMO Mobility, ADC Academic, Automatisation), certifications et architecture logicielle.' },
      { name: 'twitter:image', content: 'https://djibrila-ibrahim.com/assets/img/abba-avatar.png' }
    ]);

    // 4. Données structurées (Schema.org JSON-LD)
    const script = this.renderer.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Person",
      "name": "Djibrila Ibrahim",
      "alternateName": "Abba",
      "jobTitle": "Full-Stack Software Developer",
      "url": "https://djibrila-ibrahim.com",
      "image": "https://djibrila-ibrahim.com/assets/img/abba-avatar.png",
      "sameAs": [
        "https://github.com/Abba-art",
        "https://www.linkedin.com/in/djibril-ibrahim-1722993a4/"
      ],
      "knowsAbout": [
        "Angular", "React", "Next.js", "Node.js", "NestJS", "TypeScript", "PostgreSQL", "Tailwind CSS", "n8n", "AI Workflows"
      ],
      "worksFor": [
        {
          "@type": "Project",
          "name": "ZEMO Mobility"
        },
        {
          "@type": "Project",
          "name": "ADC Academic Platform"
        }
      ],
      "alumniOf": {
        "@type": "EducationalOrganization",
        "name": "freeCodeCamp"
      }
    });
    this.renderer.appendChild(this.document.head, script);
  }
}
