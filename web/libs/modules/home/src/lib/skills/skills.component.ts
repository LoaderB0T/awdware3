import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { JigTooltip } from '@awdlab/jig/tooltip';

import { knowledge } from './knowledge';
import { skills } from './skills';
import { LogoService } from '../services/logo.service';

@Component({
  imports: [TranslatePipe, JigTooltip],
  selector: 'awd-skills',
  templateUrl: 'skills.component.html',
  styleUrls: ['skills.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkillsComponent {
  public readonly logoService = inject(LogoService);
  public skills = skills;
  public knowledge = knowledge;

  constructor() {
    this.knowledge.sort(() => Math.random() - 0.5);
  }
}
