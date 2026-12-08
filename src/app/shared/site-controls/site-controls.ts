import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LANG_IDS, LanguageService } from '../../core/services/language.service';
import { THEME_IDS, ThemeId, ThemeService } from '../../core/services/theme.service';
import { ui } from '../../core/i18n/ui';

@Component({
  selector: 'app-site-controls',
  templateUrl: './site-controls.html',
  styleUrl: './site-controls.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteControls {
  private readonly themeService = inject(ThemeService);
  protected readonly language = inject(LanguageService);

  protected readonly ui = ui;
  protected readonly themes = THEME_IDS;
  protected readonly langs = LANG_IDS;
  protected readonly theme = this.themeService.theme;

  protected readonly icons: Record<ThemeId, string> = {
    terminal: 'fa-solid fa-terminal',
    editorial: 'fa-solid fa-feather',
    glass: 'fa-solid fa-gem',
  };

  protected selectTheme(theme: ThemeId): void {
    this.themeService.set(theme);
  }

  protected themeLabel(theme: ThemeId): string {
    return this.language.t(this.ui.themes[theme]);
  }
}
