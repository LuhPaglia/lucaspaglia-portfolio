import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ThemeLayoutBase } from '../../shared/theme-layout-base';

@Component({
  selector: 'app-glass-layout',
  templateUrl: './glass-layout.html',
  styleUrl: './glass-layout.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GlassLayout extends ThemeLayoutBase {
  /** Featured logos floating in the hero stack. */
  protected readonly heroStack = [
    { name: 'Java', logo: 'img/java.png' },
    { name: 'Spring Boot', logo: 'img/spring-boot.png' },
    { name: 'Docker', logo: 'img/docker.webp' },
    { name: 'AWS', logo: 'img/aws.png' },
  ];
}
