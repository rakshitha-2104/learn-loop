import {
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Login from "../pages/Login";
import Register from "../pages/Register";
import LanguageSelection from "../pages/LanguageSelection";
import Dashboard from "../pages/Dashboard";
import Subjects from "../pages/Subjects";
import Quiz from "../pages/Quiz";
import QuizResult from "../pages/QuizResult";
import Progress from "../pages/Progress";
import Chatbot from "../pages/Chatbot";

function AppRoutes() {

  return (
    <Routes>

      <Route
        path="/"
        element={
          <Navigate to="/login" />
        }
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/language"
        element={
          <LanguageSelection />
        }
      />

      <Route
        path="/dashboard"
        element={<Dashboard />}
      />

      <Route
        path="/subjects"
        element={<Subjects />}
      />

      <Route
        path="/quiz"
        element={<Quiz />}
      />

      <Route
        path="/quiz-result"
        element={<QuizResult />}
      />

      <Route
        path="/progress"
        element={<Progress />}
      />

      <Route
        path="/chatbot"
        element={<Chatbot />}
      />

    </Routes>
  );
}

export default AppRoutes;