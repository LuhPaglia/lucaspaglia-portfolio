import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ThemeLayoutBase } from '../../shared/theme-layout-base';

@Component({
  selector: 'app-terminal-layout',
  templateUrl: './terminal-layout.html',
  styleUrl: './terminal-layout.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TerminalLayout extends ThemeLayoutBase {}
