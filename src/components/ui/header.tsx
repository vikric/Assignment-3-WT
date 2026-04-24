import { useNavigate } from "react-router";
import { useAuth } from "../../hooks/useAuth";
import gameIcon from "../../assets/GameIcon.png";

const Header = () => {
  const navigate = useNavigate();
  const authState = useAuth();
  const currentUser = authState.user?.username;

  const usernamePart = currentUser?.split("_")[0] ?? "";
  const shortUsername =
    usernamePart.charAt(0).toUpperCase() + usernamePart.slice(1);

  /**
   * Logs out the active user and redirects to the login page.
   *
   * @returns Promise<void>
   */

  /**
   * Navigates to the start page.
   *
   * @returns Nothing.
   */
  const handleIndexClick = (): void => {
    navigate("/login");
  };

  /**
   * Navigates to the profile page.
   *
   * @returns Nothing.
   */
  const handleProfileClick = (): void => {
    navigate("/profile");
  };

  const handleMyLibraryClick = (): void => {
    navigate("/mylibrary");
  };

  const handleAnalysisClick = (): void => {
    navigate("/analysis");
  };

  return (
    <header className="bg-linear-to-br from-slate-700 to-purple-800 px-4 py-3">
      <nav className="flex items-center justify-between">
        <div className="flex flex-1 justify-start font-semibold text-white">
          <button
            type="button"
            onClick={handleIndexClick}
            className="cursor-pointer transition-colors hover:text-purple-200"
          >
            <img
              src={gameIcon}
              alt="GameHub logo"
              width={55}
              loading="eager"
              fetchPriority="high"
            />
          </button>
        </div>

        <div className="flex items-center gap-4 font-semibold text-white">
          <button
            type="button"
            onClick={handleMyLibraryClick}
            className="cursor-pointer transition-colors hover:text-purple-200"
          >
            {"My Library"}
          </button>
          <button
            type="button"
            onClick={handleAnalysisClick}
            className="cursor-pointer transition-colors hover:text-purple-200"
          >
            {"Analysis"}
          </button>
        </div>

        <div className="flex flex-1 justify-end gap-4 font-semibold text-white">
          <button
            type="button"
            onClick={handleProfileClick}
            className="cursor-pointer transition-colors hover:text-purple-200"
          >
            {currentUser ? shortUsername : "Profile"}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
