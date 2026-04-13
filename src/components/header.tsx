// components/Header.tsx
import { useState } from "react";
import { logoutUser } from "../services/OAuth";

const Header = () => {
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async (): Promise<void> => {
    try {
      setIsLoggingOut(true);
      await logoutUser();
    } catch (error) {
      console.error("Could not logout user:", error);
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <header className="bg-gradient-to-br from-slate-700 to-purple-800 py-3 px-4">
      <nav className="flex items-center justify-between">
        <div className="text-white"></div>

        <button
          type="button"
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="rounded bg-white px-4 py-2 text-sm font-medium text-slate-900 disabled:opacity-50"
        >
          {isLoggingOut ? "Logging out..." : "Logout"}
        </button>
      </nav>
    </header>
  );
};

export default Header;
