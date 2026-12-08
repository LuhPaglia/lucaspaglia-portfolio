import { inject } from '@angular/core';
import { ExperienceItem, profile } from '../core/data/profile';
import { ui } from '../core/i18n/ui';
import { LanguageService } from '../core/services/language.service';

/** Shared data plumbing for the three template layouts. */
export abstract class ThemeLayoutBase {
  protected readonly language = inject(LanguageService);
  protected readonly profile = profile;
  protected readonly ui = ui;

  protected readonly navItems = [
    { id: 'about', label: ui.nav.about },
    { id: 'experience', label: ui.nav.experience },
    { id: 'education', label: ui.nav.education },
    { id: 'skills', label: ui.nav.skills },
    { id: 'contact', label: ui.nav.contact },
  ] as const;

  protected readonly currentRole = profile.experience[0];
  protected readonly linkedin = profile.socials.find((item) => item.id === 'linkedin')!;

  protected period(item: ExperienceItem): string {
    const start = this.language.month(item.start);
    const end = item.end
      ? this.language.month(item.end)
      : this.language.t(ui.labels.present);
    return `${start} — ${end}`;
  }

  protected get year(): number {
    return new Date().getFullYear();
  }
}
