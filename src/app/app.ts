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
