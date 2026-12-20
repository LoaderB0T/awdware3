import { ChangeDetectionStrategy, Component } from '@angular/core';

import { BaseComponent } from './base/base.component';

@Component({
  imports: [BaseComponent],
  selector: 'awd-root',
  template: `<awd-base />`,
  providers: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {}
