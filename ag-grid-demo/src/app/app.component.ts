import { Component, OnInit } from '@angular/core';
import { ColDef } from 'ag-grid-community';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  // 列定义
  columnDefs: ColDef[] = [
    { headerName: '品牌', field: 'make', sortable: true, filter: true },
    { headerName: '型号', field: 'model', sortable: true, filter: true },
    { headerName: '价格', field: 'price', sortable: true, filter: 'agNumberColumnFilter' }
  ];

  // 表格数据
  rowData: any[] = [];

  // 默认列设置
  defaultColDef = {
    flex: 1,
    minWidth: 100,
    resizable: true
  };

  // 表格加载时获取数据
  ngOnInit() {
    fetch('https://www.ag-grid.com/example-assets/row-data.json')
      .then(result => result.json())
      .then(rowData => this.rowData = rowData);
  }
}
