import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ThemeLayoutBase } from '../../shared/theme-layout-base';

@Component({
  selector: 'app-editorial-layout',
  templateUrl: './editorial-layout.html',
  styleUrl: './editorial-layout.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EditorialLayout extends ThemeLayoutBase {}
