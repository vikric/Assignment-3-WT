import { useAuthUser } from "../hooks/useAuthUser";

import { logoutUser } from "../services/oAuth";
import { useNavigate } from "react-router";

/**
 * Renders a basic profile page using the API-issued JWT payload.
 *
 * @returns React component.
 */
export default function ProfilePage() {
  const currentUser = useAuthUser();
  const navigate = useNavigate();

  const usernamePart = currentUser?.username?.split("_")[0] ?? "";
  const shortUsername = usernamePart.charAt(0).toUpperCase() + usernamePart.slice(1);

  const role = currentUser?.role ?? "";
  const capitalizedRole = role.charAt(0).toUpperCase() + role.slice(1);

  /**
   * Logs out the current user and redirects to the login page.
   *
   * @returns Promise<void>
   */
  async function handleLogout(): Promise<void> {
    await logoutUser();
    navigate("/login");
  }

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 px-4 py-10">
        <div className="mx-auto max-w-2xl rounded-3xl border border-white/20 bg-white/10 p-8 text-center text-white shadow-2xl">
          <h1 className="mb-2 text-2xl font-bold">Account</h1>
          <p className="text-white/80">No authenticated user found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 px-4 py-10">
      <div className="mx-auto max-w-3xl rounded-3xl border border-white/20 bg-white/10 p-8 text-white shadow-2xl">
        <div className="px-4 py-10 text-center">
          <h1 className="text-3xl font-bold">My Account</h1>
          <p className="mt-2 text-white/70">Signed in through server-side GitHub OAuth</p>
        </div>

        <div className="mb-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-white/20 bg-white/10 p-5">
            <p className="mb-1 text-sm text-white/60">User Email</p>
            <p className="font-semibold">{currentUser.email}</p>
          </div>

          <div className="rounded-2xl border border-white/20 bg-white/10 p-5">
            <p className="mb-1 text-sm text-white/60">Username</p>
            <p className="font-semibold">{shortUsername ?? "Unknown"}</p>
          </div>

          <div className="rounded-2xl border border-white/20 bg-white/10 p-5 md:col-span-2">
            <p className="mb-1 text-sm text-white/60">Role</p>
            <p className="font-semibold">{capitalizedRole ?? "user"}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="cursor-pointer rounded-xl border border-white/20 bg-white/10 px-4 py-2 font-semibold text-white transition hover:bg-white/20"
        >
          Sign Out
        </button>
      </div>
    </div>
  );
}
