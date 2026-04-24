import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import { ProtectedRoute } from "./routes/protectedRoute";
import GuestRoute from "./routes/guestRoute";
import MainLayout from "./layout/mainLayout";

const LoginPage = lazy(() => import("./pages/loginPage"));
const OAuthCallbackPage = lazy(() => import("./pages/oAuthCallbackPage"));
const DashboardPage = lazy(() => import("./pages/dashboardPage"));
const MyLibraryPage = lazy(() => import("./pages/myLibrary"));
const AnalysisPage = lazy(() => import("./pages/analysisPage"));
const ProfilePage = lazy(() => import("./pages/profilePage"));
const NotFound = lazy(() => import("./pages/notFound"));

const App = () => {
  return (
    <BrowserRouter>
      <Suspense fallback={<MainLayout />}>
        <Routes>
          <Route element={<GuestRoute />}>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/auth/callback" element={<OAuthCallbackPage />} />
            <Route path="*" element={<NotFound />} />
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route element={<MainLayout />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/mylibrary" element={<MyLibraryPage />} />
              <Route path="/analysis" element={<AnalysisPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default App;
