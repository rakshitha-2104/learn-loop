import { apiRequest } from "./api";

export async function sendMessage(
  message,
  language
) {

  return apiRequest(
    "/chat",
    {
      method: "POST",

      body: JSON.stringify({
        message,
        language
      })
    }
  );
}