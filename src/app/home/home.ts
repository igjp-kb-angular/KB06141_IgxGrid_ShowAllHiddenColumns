import { ChangeDetectionStrategy, Component, signal, viewChild } from '@angular/core';
import {
  IgxColumnComponent,
  IgxGridToolbarActionsComponent,
  IgxGridToolbarComponent,
  IgxGridToolbarHidingComponent,
  IgxGridToolbarTitleComponent,
} from '@infragistics/igniteui-angular/grids/core';
import { IgxGridComponent } from '@infragistics/igniteui-angular/grids/grid';
import { DATA } from './customers';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    IgxGridComponent,
    IgxColumnComponent,
    IgxGridToolbarComponent,
    IgxGridToolbarTitleComponent,
    IgxGridToolbarActionsComponent,
    IgxGridToolbarHidingComponent,
  ],
})
export class Home {
  private readonly grid = viewChild.required<IgxGridComponent>('grid');

  protected readonly data = signal(DATA);

  protected clearHidden(): void {
    // 全ての列の非表示を解除する
    this.grid().columns.forEach((column) => (column.hidden = false));
  }
}
