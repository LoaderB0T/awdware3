import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import tablerCircleArrowRight from '@iconify/icons-tabler/circle-arrow-right.js';
import tablerCircle from '@iconify/icons-tabler/circle.js';

import { JigIcon } from '@awdlab/jig/icon';

import { timelime, TimelineEntryViewModel } from '../timeline';

@Component({
  selector: 'awd-timeline',
  imports: [JigIcon],
  templateUrl: './timeline.component.html',
  styleUrls: ['./timeline.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TimelineComponent {
  protected readonly iconDot = tablerCircle;
  protected readonly iconCurrent = tablerCircleArrowRight;

  public selectedId = input<string | undefined>();

  protected readonly refinedTimeline = timelime.map(entry => {
    const from = entry.from;
    const to = entry.to === 'today' ? new Date().getFullYear() : entry.to;
    const res: TimelineEntryViewModel = {
      ...entry,
      from,
      to,
    };
    return res;
  });

  protected readonly selectedSectionIndex = computed(() => {
    const index = timelime.findIndex(entry => entry.id === this.selectedId());
    return index;
  });

  public selectSection(index: number) {
    const timelineId = timelime[index].id;
    const el = document.querySelector(`[data-id="${timelineId}"]`);
    if (!el) {
      throw new Error(`Could not find element with data-id ${timelineId}`);
    }
    el.scrollIntoView({ behavior: 'smooth', block: 'start', inline: 'nearest' });
  }
}
