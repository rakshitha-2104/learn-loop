import { apiRequest } from "./api";

export async function getProgress() {

  return apiRequest(
    "/progress"
  );
}

export async function getProgressHistory() {

  return apiRequest(
    "/progress/history"
  );
}