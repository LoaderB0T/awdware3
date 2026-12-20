import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  numberAttribute,
  signal,
} from '@angular/core';

import { TranslationService } from '@awdlab/shared';

@Component({
  imports: [],
  selector: 'awd-image',
  templateUrl: './image.component.html',
  styleUrls: ['./image.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.center]': 'center()',
    '[style.--width.%]': 'width()',
    '[style.max-height.px]': 'maxheight()',
    '(document:keydown.escape)': 'closeFullscreen()',
  },
})
export class ImageComponent {
  protected readonly t = inject(TranslationService).translations;
  public readonly src = input.required<string>();
  public readonly alt = input.required<string>();

  /**
   * Set the image to be centered in the container
   */
  public readonly center = input(false, { transform: booleanAttribute });

  /**
   * Set the width of the image in %
   */
  public readonly width = input(100, { transform: (v: unknown) => numberAttribute(v, 0) });

  /**
   * Set the max height of the image in px
   */
  public readonly maxheight = input<number | undefined, unknown>(undefined, {
    transform: (v: unknown) => numberAttribute(v, 0),
  });

  protected readonly isFullscreen = signal(false);
  protected readonly isZoom = signal(false);

  protected openFullscreen() {
    this.isFullscreen.set(true);
  }
  protected toggleZoom(event: Event) {
    this.isZoom.update(f => !f);
    return event.stopPropagation();
  }
  protected closeFullscreen() {
    this.isFullscreen.set(false);
    this.isZoom.set(false);
  }
}
