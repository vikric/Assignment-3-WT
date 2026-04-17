import LoginPage from "./pages/loginPage";
import { ProtectedRoute } from "./routes/protectedRoute";
import GuestRoute from "./routes/guestRoute";
import DashboardPage from "./pages/dashboardPage";
import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import MainLayout from "./layout/mainLayout";
import ProfilePage from "./pages/profilePage";
import OAuthCallbackPage from "./pages/oAuthCallbackPage";
import MyLibraryPage from "./pages/myLibrary";
import AnalysisPage from "./pages/analysisPage";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<GuestRoute />}>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/auth/callback" element={<OAuthCallbackPage />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/mylibrary" element={<MyLibraryPage />} />
            <Route path="/analysis" element={<AnalysisPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
