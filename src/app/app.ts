import { Component, signal, OnInit, Inject, Renderer2 } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Meta, MetaDefinition, Title } from '@angular/platform-browser';
import { HeroSection } from './components/hero-section/hero-section';
import { NavbarComponent } from './components/navbar/navbar';
import { AboutSectionComponent } from './components/about-section/about-section';
import { ProjectsSectionComponent } from './components/projects-section/projects-section';
import { CertificationsListComponent, CERTIFICATIONS_DATA } from './components/certifications-list/certifications-list';
import { CertificationsIntroComponent } from './components/certifications-intro/certifications-intro';
import { ContactComponent } from './components/contact/contact';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [
    HeroSection,
    NavbarComponent,
    AboutSectionComponent,
    ProjectsSectionComponent,
    CertificationsIntroComponent,
    CertificationsListComponent,
    ContactComponent,
  ],
})
export class App implements OnInit {
  protected readonly title = signal('Djibrila Ibrahim (Abba) | Full-Stack Software Developer');

  constructor(
    private titleService: Title,
    private metaService: Meta,
    private renderer: Renderer2,
    @Inject(DOCUMENT) private document: Document
  ) {}

  ngOnInit(): void {
    const pageTitle = 'Djibrila Ibrahim (Abba) | Full-Stack Software Developer';
    const description =
      'Portfolio de Djibrila Ibrahim (Abba) : SFR-LOOP (ERP recyclage plastique), Westson Group SA, Westson BTP-Immo, Claudia Sims Design, Chat & Call Microservice (WebSockets/VoIP), Big Data Center Academy, ZEMO Mobility, automatisations n8n IA et 7 certifications vérifiées (HP LIFE & freeCodeCamp).';
    const imageUrl = 'https://djibrila-ibrahim.com/img/me-dark.png';
    const siteUrl = 'https://djibrila-ibrahim.com/';

    this.titleService.setTitle(pageTitle);

    const tags: MetaDefinition[] = [
      { name: 'description', content: description },
      { property: 'og:title', content: pageTitle },
      { property: 'og:description', content: description },
      { property: 'og:image', content: imageUrl },
      { property: 'og:url', content: siteUrl },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: pageTitle },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: imageUrl },
    ];

    for (const tag of tags) {
      this.metaService.updateTag(tag);
    }

    // Avoid duplicating JSON-LD during SSR hydration
    if (this.document.getElementById('portfolio-jsonld')) return;

    const script = this.renderer.createElement('script');
    script.id = 'portfolio-jsonld';
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Djibrila Ibrahim',
      alternateName: 'Abba',
      jobTitle: 'Full-Stack Software Developer',
      url: siteUrl,
      image: imageUrl,
      email: 'mailto:iabba1374@gmail.com',
      sameAs: [
        'https://github.com/Abba-art',
        'https://www.linkedin.com/in/djibril-ibrahim-1722993a4/',
        'https://westsongroup-sa.com/',
        'https://westson-btp-immo-ltd.westsongroup-sa.com/',
        'https://claudiasimsdesign.com/',
        'https://groupe-bigdatacenter.com/academy',
      ],
      knowsAbout: [
        'Angular',
        'React',
        'Next.js',
        'Node.js',
        'NestJS',
        'TypeScript',
        'PostgreSQL',
        'Prisma',
        'Tailwind CSS',
        'ERP Systems',
        'Event-Driven Architecture',
        'WebSockets',
        'VoIP',
        'WebRTC',
        'n8n',
        'AI Automation',
        'Cybersecurity Awareness',
        'Agile Project Management',
        'Scrum',
      ],
      alumniOf: [
        { '@type': 'EducationalOrganization', name: 'freeCodeCamp' },
        { '@type': 'EducationalOrganization', name: 'HP LIFE | HP Foundation' },
      ],
      hasCredential: CERTIFICATIONS_DATA.map((cert) => ({
        '@type': 'EducationalOccupationalCredential',
        name: cert.title.fr,
        alternateName: cert.title.en,
        credentialCategory: 'certificate',
        image: `https://djibrila-ibrahim.com${cert.imageUrl}`,
        url: `https://djibrila-ibrahim.com${cert.imageUrl}`,
        ...(cert.date ? { dateCreated: cert.date } : {}),
        ...(cert.credentialId ? { identifier: cert.credentialId } : {}),
        recognizedBy: {
          '@type': 'Organization',
          name: cert.issuer,
        },
      })),
    });
    this.renderer.appendChild(this.document.head, script);
  }
}
