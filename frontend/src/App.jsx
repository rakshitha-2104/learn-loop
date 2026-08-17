import { BrowserRouter } from "react-router-dom";

import AppRoutes from "./routes/AppRoutes";

import { AuthProvider } from "./context/AuthContext";

import { LanguageProvider } from "./context/LanguageContext";

function App() {
  return (
    <BrowserRouter>

      <AuthProvider>

        <LanguageProvider>

          <AppRoutes />

        </LanguageProvider>

      </AuthProvider>

    </BrowserRouter>
  );
}

export default App;