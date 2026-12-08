import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SiteControls } from './shared/site-controls/site-controls';
import { ThemeService } from './core/services/theme.service';
import { TerminalLayout } from './themes/terminal/terminal-layout';
import { EditorialLayout } from './themes/editorial/editorial-layout';
import { GlassLayout } from './themes/glass/glass-layout';

@Component({
  selector: 'app-root',
  imports: [SiteControls, TerminalLayout, EditorialLayout, GlassLayout],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @switch (theme()) {
      @case ('editorial') {
        <app-editorial-layout />
      }
      @case ('glass') {
        <app-glass-layout />
      }
      @default {
        <app-terminal-layout />
      }
    }
    <app-site-controls />
  `,
})
export class App {
  protected readonly theme = inject(ThemeService).theme;
}
