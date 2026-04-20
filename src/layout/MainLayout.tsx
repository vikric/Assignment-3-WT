// layouts/MainLayout.tsx
import { Outlet } from "react-router";
import Header from "../components/ui/header";

const MainLayout = () => {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900">
        <Outlet />
      </main>
    </>
  );
};

export default MainLayout;
