import { Injectable, effect, signal } from '@angular/core';

export type ThemeId = 'terminal' | 'editorial' | 'glass';

/** Also the order of the buttons in the switcher: the default comes first. */
export const THEME_IDS: readonly ThemeId[] = ['editorial', 'terminal', 'glass'];

const DEFAULT_THEME: ThemeId = 'editorial';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly theme = signal<ThemeId>(initialTheme());

  constructor() {
    effect(() => {
      document.documentElement.dataset['theme'] = this.theme();
    });
  }

  set(theme: ThemeId): void {
    this.theme.set(theme);
  }

  next(): void {
    this.theme.update((current) => {
      const index = THEME_IDS.indexOf(current);
      return THEME_IDS[(index + 1) % THEME_IDS.length];
    });
  }
}

/**
 * Every visit starts on the default template. Nothing is persisted, so the only
 * way to land on another one is `?theme=`, which keeps shared links working.
 */
function initialTheme(): ThemeId {
  // Drop leftover keys from when the picker used to persist across visits.
  localStorage.removeItem('portfolio.theme');
  const fromUrl = new URLSearchParams(location.search).get('theme') as ThemeId | null;
  return fromUrl && THEME_IDS.includes(fromUrl) ? fromUrl : DEFAULT_THEME;
}
