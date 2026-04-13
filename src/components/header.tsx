// components/Header.tsx
import { useState } from "react";
import { logoutUser } from "../services/OAuth";
import { getCurrentUser } from "../services/OAuth";
import { useNavigate } from "react-router";

/**
 * Enkel applikationsheader med logout och användarinformation.
 *
 * Returvärde:
 * - Header-komponent
 */
const Header = () => {
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const auth = getCurrentUser();
  const navigate = useNavigate();

  console.log(auth);

  /**
   * Hanterar utloggning.
   *
   * Returvärde:
   * - Promise<void>
   */
  const handleLogout = async (): Promise<void> => {
    try {
      setIsLoggingOut(true);
      await logoutUser();
    } catch (error) {
      console.error("Kunde inte logga ut användaren:", error);
    } finally {
      setIsLoggingOut(false);
    }
  };

  const handleEntryClick = async (): Promise<void> => {
    navigate("/login");
  };

  return (
    <header className="bg-gradient-to-br from-slate-700 to-purple-800 py-3 px-4">
      <nav className="flex items-center justify-between">
        <button
          type="button"
          onClick={handleEntryClick}
          className="text-white font-semibold hover:text-purple-200 transition-colors cursor-pointer"
        >GameHub
        </button>

        <button
          type="button"
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="rounded bg-white px-4 py-2 text-sm font-medium text-slate-900 disabled:opacity-50"
        >
          {isLoggingOut ? "Loggar ut..." : auth?.email}
        </button>
      </nav>
    </header>
  );
};

export default Header;
