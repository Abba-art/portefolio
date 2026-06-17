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
