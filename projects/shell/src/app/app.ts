import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ShellView } from './view/shell.view';

@Component({
  selector: 'app-root',
  imports: [ShellView],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<app-shell />`,
})
export class App {}
