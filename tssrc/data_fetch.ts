import { PLAYER_KEYS, type Player } from "./api.js";

fetch("/users")
.then(res => res.json())
.then((json: Player[]) => {
  const tableBody = document.createElement('tbody');

  for (const player of json) {
    const row = document.createElement('tr');
    row.className = "data-table-entry";
  
    for (const key of PLAYER_KEYS) {
      const field = document.createElement('td');
      field.textContent = player[key];
  
      row.appendChild(field);
    }

    tableBody.appendChild(row);
  }

  const table = document.querySelector('.player-results-area .data-table');

  table?.appendChild(tableBody);
});