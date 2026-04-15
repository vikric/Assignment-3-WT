// layouts/MainLayout.tsx
import { Outlet } from "react-router";
import Header from "../components/ui/header";

const MainLayout = () => {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
    </>
  );
};

export default MainLayout;
