import { ViewChild, AfterViewInit, Component, OnInit } from '@angular/core';
import { IgxColumnComponent, IgxGridComponent } from 'igniteui-angular';
import { DATA } from '../../data/customers';

@Component({
  selector: 'app-grid-column-hiding-toolbar-sample',
  styleUrls: ['./grid-column-hiding-toolbar-sample.component.scss'],
  templateUrl: './grid-column-hiding-toolbar-sample.component.html'
})
export class GridColumnHidingToolbarSampleComponent implements OnInit {
  @ViewChild('grid', { static: true }) public grid: IgxGridComponent;

  public data: any[];

  constructor() {}

  public ngOnInit() {
    this.data = DATA;
  }

  public claerHidden() {
    // 全ての列の非表示を解除する
    this.grid.columns.forEach(column => (column.hidden = false));
  }
}
