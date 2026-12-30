import {
  ChangeDetectionStrategy,
  Component,
  inject,
  viewChild,
} from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import {
  BmbButtonDirective,
  BmbCardComponent,
  BmbCardContentComponent,
  BmbDividerComponent,
  BmbLayoutDirective,
  BmbLayoutItemDirective,
  BmbSearchInputComponent,
  BmbSidebarComponent,
  BmbSimpleHeaderComponent,
  BmbSwitchComponent,
  BmbVerticalLayoutDirective,
  BmbVerticalLayoutItemDirective,
  ThemeService,
} from 'ui-angular';
import { GALLERY_ITEMS } from './gallery-catalog';
import { laboratoryNavigation } from './gallery-navigation';

@Component({
  selector: 'app-gallery-shell',
  imports: [
    RouterOutlet,
    BmbSidebarComponent,
    BmbButtonDirective,
    BmbCardComponent,
    BmbCardContentComponent,
    BmbDividerComponent,
    BmbLayoutDirective,
    BmbLayoutItemDirective,
    BmbSearchInputComponent,
    BmbSimpleHeaderComponent,
    BmbSwitchComponent,
    BmbVerticalLayoutDirective,
    BmbVerticalLayoutItemDirective,
  ],
  templateUrl: './gallery-shell.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryShell {
  private readonly router = inject(Router);
  readonly themeService = inject(ThemeService);
  readonly searchInput = viewChild.required(BmbSearchInputComponent);
  readonly navigation = laboratoryNavigation;
  readonly searchSuggestions = GALLERY_ITEMS.map((item) => item.title);

  constructor() {
    this.themeService.setInitialTheme('dark');
  }

  search(value: string = this.searchInput().filterControl.value ?? ''): void {
    this.searchInput().closeList();
    void this.router.navigate(['/'], {
      queryParams: { q: value.trim() || null },
    });
  }

  setDarkTheme(isDark: boolean): void {
    this.themeService.setThemeAndSaveInLocal(isDark ? 'dark' : 'light');
  }

  goHome(): void {
    void this.router.navigate(['/']);
  }
}
