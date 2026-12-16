export type TableColumn<K extends string> = {
  field: K;
  display: string;
};

export type TableRow<K extends string> = Record<K, unknown>;

function tableHead<K extends string>(columns: TableColumn<K>[]): HTMLTableSectionElement {
  const tableHead = document.createElement('thead');
  tableHead.className = "data-table-head";

  const row = document.createElement('tr');
  row.className = "data-table-head";
  
  for (const col of columns) {
    const column = document.createElement('th');
    column.textContent = col.display;
    
    row.append(column);
  }

  tableHead.append(row);

  return tableHead;
}

function tableBody<K extends string>(columns: TableColumn<K>[], rows: TableRow<K>[]): HTMLTableSectionElement {
  const tableBody = document.createElement('tbody');

  for (const row of rows) {
    const tr = document.createElement('tr');
    tr.className = "data-table-entry";
  
    for (const col of columns) {
      const field = document.createElement('td');
      field.textContent = String(row[col.field]);
  
      tr.appendChild(field);
    }

    tableBody.appendChild(tr);
  }

  return tableBody;
}

export function htmlTable<K extends string>(columns: TableColumn<K>[], rows: TableRow<K>[]) {
  const table = document.createElement('table');
  table.className = "data-table";

  table.append(tableHead(columns), tableBody(columns, rows));

  return table;
}