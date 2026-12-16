import { PLAYER_KEYS, type Player } from "./api.js";
import { htmlTable } from "./html_table.js";

const playerResultsArea = document.querySelector<HTMLDivElement>('.player-results-area');

if (playerResultsArea == null) {
  throw new Error("querySelector failed, .player-results-area");
}

playerResultsArea.textContent = "Loading...";

fetch("/users")
.then(res => res.json())
.then((json: Player[]) => {
  playerResultsArea.textContent = null;
  playerResultsArea.append(htmlTable([{ field: 'name', display: 'Name' }], json))
})
.catch(e => {
  const message = Error.isError(e) ? e.message : "unknown";
  playerResultsArea.textContent = `Failed to GET /users (${message})`
});