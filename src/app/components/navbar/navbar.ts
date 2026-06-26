import { Component, HostListener, Inject, PLATFORM_ID, inject, computed } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ButtonComponent } from '../ui/button/button';
import { Logo } from '../ui/logo/logo';
import { ThemeService } from '../../services/theme.service';
import { TRANSLATIONS } from '../../i18n/translations';

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css'],
  imports: [ButtonComponent, Logo],
})
export class NavbarComponent {
  // --- Injection du service ---
  readonly themeService = inject(ThemeService);

  // --- Traductions réactives ---
  readonly t = computed(() => TRANSLATIONS[this.themeService.lang()].nav);

  // --- État de la navbar ---
  isScrolled = false;
  isNavbarHidden = false;
  isMobileMenuOpen = false;
  activeSection = 'hero';

  private lastScrollY = 0;
  private isBrowser: boolean;

  private readonly sections = [
    'hero',
    'about',
    'projects',
    'certifications-intro',
    'certs-list',
    'contact',
  ];

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    if (!this.isBrowser) return;

    const currentScrollY = window.scrollY;
    this.isScrolled = currentScrollY > 50;

    // Scroll-spy dynamique
    let current = 'hero';
    for (const section of this.sections) {
      const element = document.getElementById(section);
      if (element) {
        const rect = element.getBoundingClientRect();
        if (rect.top <= window.innerHeight / 3) {
          current = section;
        }
      }
    }

    this.activeSection =
      current === 'certifications-intro' || current === 'certs-list' ? 'certs-list' : current;

    // Masquage intelligent
    if (current === 'certifications-intro') {
      this.isNavbarHidden = true;
    } else if (currentScrollY > this.lastScrollY && currentScrollY > 100) {
      this.isNavbarHidden = true;
      this.closeMobileMenu();
    } else {
      this.isNavbarHidden = false;
    }

    this.lastScrollY = currentScrollY;
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen = false;
  }

  scrollTo(section: string): void {
    const targetSection = section === 'certs-list' ? 'certifications-intro' : section;
    this.activeSection = section;
    this.closeMobileMenu();

    const element = document.getElementById(targetSection);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  toggleLang(): void {
    this.themeService.toggleLang();
  }
}
