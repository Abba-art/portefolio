import { Injectable, Inject, PLATFORM_ID, signal, computed } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type Theme = 'light' | 'dark';
export type Lang = 'en' | 'fr';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly isBrowser: boolean;

  // --- Signals réactifs (Angular 17+) ---
  readonly theme = signal<Theme>('dark');
  readonly lang = signal<Lang>('en');

  /** Dérivé : `true` si thème sombre */
  readonly isDark = computed(() => this.theme() === 'dark');

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);

    if (this.isBrowser) {
      // Lecture des préférences sauvegardées
      const savedTheme = localStorage.getItem('theme') as Theme | null;
      const savedLang = localStorage.getItem('lang') as Lang | null;

      // Thème par défaut : on respecte la préférence système si pas de sauvegarde
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      this.theme.set(savedTheme ?? (prefersDark ? 'dark' : 'light'));
      this.lang.set(savedLang ?? 'en');

      this.applyTheme(this.theme());
    }
  }

  /** Bascule entre light et dark */
  toggleTheme(): void {
    const next: Theme = this.theme() === 'dark' ? 'light' : 'dark';
    this.theme.set(next);
    if (this.isBrowser) {
      this.applyTheme(next);
      localStorage.setItem('theme', next);
    }
  }

  /** Bascule entre EN et FR */
  toggleLang(): void {
    const next: Lang = this.lang() === 'en' ? 'fr' : 'en';
    this.lang.set(next);
    if (this.isBrowser) {
      localStorage.setItem('lang', next);
      document.documentElement.lang = next;
    }
  }

  // --- Méthode privée : applique le thème sur <html> ---
  private applyTheme(theme: Theme): void {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    // On remplace aussi color-scheme pour les scrollbars natives
    root.style.colorScheme = theme;
  }
}
