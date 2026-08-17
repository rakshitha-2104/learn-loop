import { apiRequest } from "./api";

export async function getQuizzes(
  language
) {

  return apiRequest(
    `/quizzes?language=${language}`
  );
}

export async function getQuizQuestions(
  quizId
) {

  return apiRequest(
    `/quizzes/${quizId}/questions`
  );
}

export async function submitQuiz(
  quizId,
  answers
) {

  return apiRequest(
    `/quizzes/${quizId}/submit`,
    {
      method: "POST",

      body: JSON.stringify({
        answers
      })
    }
  );
}