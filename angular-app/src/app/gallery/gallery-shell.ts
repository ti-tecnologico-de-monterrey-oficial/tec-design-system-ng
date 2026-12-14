import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {
  BmbSidebarComponent,
  BmbThemeComponent,
  BmbTopBarComponent,
} from 'ui-angular';
import { galleryNavigation } from './gallery-navigation';

@Component({
  selector: 'app-gallery-shell',
  imports: [
    RouterOutlet,
    BmbSidebarComponent,
    BmbThemeComponent,
    BmbTopBarComponent,
  ],
  templateUrl: './gallery-shell.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryShell {
  readonly navigation = galleryNavigation;
  readonly userInformation = {
    name: 'Santiago Hernández',
    image: 'https://picsum.photos/id/64/200/300',
    role: 'Arquitecto de Software',
  };
}
