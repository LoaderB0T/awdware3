import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { TranslationService } from '@awdlab/shared';

import { ProjectComponent } from './project/project.component';
import { projects } from './projects';

@Component({
  imports: [ProjectComponent],
  templateUrl: './projects-base.component.html',
  styleUrls: ['./projects-base.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsBaseComponent {
  protected readonly t = inject(TranslationService).translations;
  public projects = projects;
}
