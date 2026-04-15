import LoginPage from "./pages/loginPage.tsx";
import { ProtectedRoute } from "./routes/protectedRoute.tsx";
import GuestRoute from "./routes/guestRoute.tsx";
import DashboardPage from "./pages/dashboardPage.tsx";
import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import MainLayout from "./layout/mainLayout.tsx";
import ProfilePage from "./pages/profilePage.tsx";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<GuestRoute />}>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<LoginPage />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
