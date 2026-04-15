// components/Header.tsx
import { useState } from "react";
import { logoutUser } from "../../services/oAuth";
import { getCurrentUser } from "../../services/oAuth";
import { useNavigate } from "react-router";

const Header = () => {
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const auth = getCurrentUser();
  const navigate = useNavigate();

  /* console.log(auth); */

  const handleLogout = async (): Promise<void> => {
    try {
      setIsLoggingOut(true);
      await logoutUser();
    } catch (error) {
      console.error("Could not sign out:", error);
    } finally {
      setIsLoggingOut(false);
    }
  };

  const handleIndexClick = async (): Promise<void> => {
    navigate("/login");
  };

  const handleProfileClick = async (): Promise<void> => {
    navigate("/profile");
  };

  return (
    <header className="bg-gradient-to-br from-slate-700 to-purple-800 py-3 px-4">
      <nav className="flex items-center justify-between">
        <div className="flex-1 flex justify-start text-white font-semibold">
          <button
            type="button"
            onClick={handleIndexClick}
            className="hover:text-purple-200 transition-colors cursor-pointer"
          >
            GameHub
          </button>
        </div>

        <div className="flex items-center gap-4 text-white font-semibold ">
          <button className="hover:text-purple-200 transition-colors cursor-pointer">My Library</button>
          <button className="hover:text-purple-200 transition-colors cursor-pointer">Analysis</button>
        </div>
        <div className="flex-1 flex justify-end gap-4 text-white font-semibold ">
          <button
            type="button"
            onClick={handleProfileClick}
            className="hover:text-purple-200 transition-colors cursor-pointer"
          >
            {isLoggingOut ? "Signing out..." : auth?.email}
          </button>

          <button
            type="button"
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="text-white font-semibold hover:text-purple-200 transition-colors cursor-pointer"
          >
            {isLoggingOut ? "Signing out..." : "Sign Out"}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
