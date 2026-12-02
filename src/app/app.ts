import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ShellView } from './shell/view/shell.view';

@Component({
  selector: 'app-root',
  imports: [ShellView],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<app-shell />`,
})
export class App {}
