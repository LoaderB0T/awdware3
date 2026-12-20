import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { TranslationService } from '@awdlab/shared';

@Component({
  imports: [],
  templateUrl: './timeline-item-idea.component.html',
  styleUrls: ['./timeline-item-idea.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TimelineItemIdeaComponent {
  protected readonly lang = inject(TranslationService).currentLang;
}
