import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject,
  input,
  signal,
} from '@angular/core';
import tablerStar from '@iconify/icons-tabler/star.js';

import { JigButton } from '@awdlab/jig/button';
import { JigIcon } from '@awdlab/jig/icon';
import { CardComponent, TranslationService } from '@awdlab/shared';

import { RepoInfo } from '../../models/compact-repo-info.model';
import { RepoInfoService } from '../../services/repo-info.service';
import { Project } from '../projects';

@Component({
  imports: [CardComponent, JigButton, JigIcon],
  selector: 'awd-project',
  templateUrl: './project.component.html',
  styleUrls: ['./project.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectComponent implements OnInit {
  private readonly _translationService = inject(TranslationService);
  protected readonly t = this._translationService.translations;
  private readonly _repoInfoService = inject(RepoInfoService);
  protected readonly iconStar = tablerStar;
  public readonly repoInfo = signal<RepoInfo | null>(null);
  public readonly lang = this._translationService.currentLang;

  public readonly project = input.required<Project>();

  public async ngOnInit() {
    const repoInfo = await this._repoInfoService.getRepoInfo(
      this.project().gitHubUser,
      this.project().name
    );
    this.repoInfo.set(repoInfo);
  }

  // https://devicon.dev/
  public toLanguageIcon(language: string): string {
    if (!language) {
      return '';
    }
    switch (language.toLowerCase()) {
      case 'c++':
        return 'cplusplus-plain';
      case 'typescript':
        return 'typescript-original';
      default:
        return '';
    }
  }
}
