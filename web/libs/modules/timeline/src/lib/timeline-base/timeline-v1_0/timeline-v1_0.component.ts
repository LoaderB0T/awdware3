import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { TranslationService } from '@awdlab/shared';

import { ImageComponent } from '../../image/image.component';

@Component({
  imports: [ImageComponent],
  templateUrl: './timeline-v1_0.component.html',
  styleUrls: ['./timeline-v1_0.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TimelineItemV1_0Component {
  protected readonly lang = inject(TranslationService).currentLang;
}
