import { DOCUMENT } from '@angular/common';
import { Injectable, effect, inject, signal } from '@angular/core';

export type PortfolioTheme = 'dark' | 'light';

const THEME_STORAGE_KEY = 'portfolio-theme';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly _theme = signal<PortfolioTheme>(this.resolveInitialTheme());

  readonly theme = this._theme.asReadonly();

  constructor() {
    // Sync reactive Signal state with external DOM attribute and localStorage
    effect(() => {
      const currentTheme = this._theme();
      this.document.documentElement.setAttribute('data-theme', currentTheme);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, currentTheme);
      } catch {
        // Storage may be unavailable in restricted/private browser contexts
      }
    });
  }

  toggleTheme(): void {
    this._theme.update((current) => (current === 'dark' ? 'light' : 'dark'));
  }

  setTheme(theme: PortfolioTheme): void {
    this._theme.set(theme);
  }

  private resolveInitialTheme(): PortfolioTheme {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') {
        return saved;
      }
    } catch {
      // Ignore storage access errors
    }

    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: light)').matches) {
      return 'light';
    }

    return 'dark';
  }
}
