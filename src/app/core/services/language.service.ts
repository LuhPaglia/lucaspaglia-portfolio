import { Injectable, computed, effect, signal } from '@angular/core';
import { I18nList, I18nText, Lang } from '../data/profile';

/** Also the order of the buttons in the switcher: the default comes first. */
export const LANG_IDS: readonly Lang[] = ['en', 'pt'];

const DEFAULT_LANG: Lang = 'en';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  readonly lang = signal<Lang>(initialLang());
  readonly isPt = computed(() => this.lang() === 'pt');

  constructor() {
    effect(() => {
      document.documentElement.lang = this.lang() === 'pt' ? 'pt-BR' : 'en';
    });
  }

  set(lang: Lang): void {
    this.lang.set(lang);
  }

  toggle(): void {
    this.lang.update((current) => (current === 'pt' ? 'en' : 'pt'));
  }

  /** Resolves a bilingual string for the active language. */
  readonly t = (text: I18nText): string => text[this.lang()];

  /** Resolves a bilingual list for the active language. */
  readonly tl = (list: I18nList): readonly string[] => list[this.lang()];

  /** Formats a `YYYY-MM` value as a localized month/year label. */
  readonly month = (value: string): string => {
    const [year, month] = value.split('-').map(Number);
    const formatter = new Intl.DateTimeFormat(
      this.lang() === 'pt' ? 'pt-BR' : 'en-US',
      { month: 'short', year: 'numeric' },
    );
    return formatter.format(new Date(year, month - 1, 1));
  };
}

/**
 * Every visit starts in the default language — the browser preference is not
 * consulted, so the page reads the same for everyone. `?lang=` still wins.
 */
function initialLang(): Lang {
  // Drop leftover keys from when the picker used to persist across visits.
  localStorage.removeItem('portfolio.lang');
  const fromUrl = new URLSearchParams(location.search).get('lang');
  return fromUrl === 'pt' || fromUrl === 'en' ? fromUrl : DEFAULT_LANG;
}
