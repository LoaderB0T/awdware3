import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { JigTooltip } from '@awdlab/jig/tooltip';
import { TranslationService } from '@awdlab/shared';


import { LogoService } from '../services/logo.service';
import { knowledge } from './knowledge';
import { skills } from './skills';

@Component({
  imports: [JigTooltip],
  selector: 'awd-skills',
  templateUrl: 'skills.component.html',
  styleUrls: ['skills.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkillsComponent {
  protected readonly t = inject(TranslationService).translations;
  public readonly logoService = inject(LogoService);
  public skills = skills;
  public knowledge = knowledge;

  constructor() {
    this.knowledge.sort(() => Math.random() - 0.5);
  }
}
