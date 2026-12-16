use axum::{
    extract::{Json, State},
    http::StatusCode,
    response::IntoResponse,
};
use serde::Serialize;

use crate::state::AppState;

#[derive(Serialize)]
struct Player {
  name: String
}

pub async fn get_users(
    State(state): State<AppState>,
) -> impl IntoResponse  {
  match sqlx::query_as!(Player, "SELECT name FROM players")
  .fetch_all(&state.db_conn)
  .await
  {
    Ok(v) => Ok(Json(v)),
    Err(_) => Err(StatusCode::INTERNAL_SERVER_ERROR)
  }
}