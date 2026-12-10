import { NgComponentOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { BmbThemeComponent } from 'ui-angular';
import { findGalleryExample } from '../../gallery-catalog';

@Component({
  selector: 'app-example-preview',
  imports: [NgComponentOutlet, BmbThemeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <bmb-theme [showControls]="false" initialTheme="dark" />
    @if (example(); as example) {
      <ng-container *ngComponentOutlet="example.component" />
    }
  `,
})
export class ExamplePreview {
  private readonly exampleId = toSignal(
    inject(ActivatedRoute).paramMap.pipe(
      map((params) => params.get('exampleId') ?? ''),
    ),
    { initialValue: '' },
  );

  readonly example = computed(() => findGalleryExample(this.exampleId()));
}
