import {
  ChangeDetectionStrategy,
  Component,
  Input,
  OnInit,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

import { CardComponent } from '@awdlab/shared';

import { RepoInfo } from '../../models/compact-repo-info.model';
import { RepoInfoService } from '../../services/repo-info.service';
import { Project } from '../projects';

@Component({
  imports: [TranslatePipe, CardComponent],
  selector: 'awd-project',
  templateUrl: './project.component.html',
  styleUrls: ['./project.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectComponent implements OnInit {
  private readonly _repoInfoService = inject(RepoInfoService);
  private readonly _translateService = inject(TranslateService);
  public readonly repoInfo = signal<RepoInfo | null>(null);
  public readonly lang: Signal<string | null>;

  @Input({ required: true }) project!: Project;

  constructor() {
    const langChange = toSignal(this._translateService.onLangChange);
    this.lang = computed<string | null>(
      () => langChange()?.lang ?? this._translateService.currentLang
    );
  }

  public async ngOnInit() {
    if (!this.project) {
      throw new Error('ProjectComponent: project is not defined');
    }
    const repoInfo = await this._repoInfoService.getRepoInfo(
      this.project.gitHubUser,
      this.project.name
    );
    this.repoInfo.set(repoInfo);
  }

  /** A logo from the home module's assets (`assets/home/img/logo_<name>.svg`), or '' for none. */
  public toLanguageIcon(language: string): string {
    if (!language) {
      return '';
    }
    switch (language.toLowerCase()) {
      case 'c++':
        return 'cpp';
      case 'typescript':
        return 'ts';
      default:
        return '';
    }
  }
}
