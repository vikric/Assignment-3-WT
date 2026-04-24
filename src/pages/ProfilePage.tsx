import { logoutUser, deleteMyAccount } from "../services/OAuth";
import { useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";
import { useState } from "react";

/**
 * Renders a basic profile page using the API-issued JWT payload.
 *
 * @returns React component.
 */
export default function ProfilePage() {
  const authState = useAuth();
  const navigate = useNavigate();

  const [isDeleteConfirmVisible, setIsDeleteConfirmVisible] =
    useState<boolean>(false);
  const [isDeletingAccount, setIsDeletingAccount] = useState<boolean>(false);
  const [deleteErrorMessage, setDeleteErrorMessage] = useState<string>("");

  const currentUser = authState.user;
  const usernamePart = currentUser?.username?.split("_")[0] ?? "";
  const shortUsername =
    usernamePart.charAt(0).toUpperCase() + usernamePart.slice(1);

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

  async function handleDeleteAccount(): Promise<void> {
    try {
      setIsDeletingAccount(true);
      setDeleteErrorMessage("");
      await deleteMyAccount();
    } catch (error) {
      console.error("Could not delete account:", error);
      setDeleteErrorMessage("Could not delete account. Please try again.");
    } finally {
      setIsDeletingAccount(false);
    }
  }

  function showDeleteConfirmation(): void {
    setDeleteErrorMessage("");
    setIsDeleteConfirmVisible(true);
  }

  function hideDeleteConfirmation(): void {
    if (isDeletingAccount) {
      return;
    }

    setDeleteErrorMessage("");
    setIsDeleteConfirmVisible(false);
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
        </div>
        <div className="mb-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-white/20 bg-white/10 p-5">
            <p className="mb-1 text-white/60">User Email</p>
            <p className="font-semibold">{currentUser.email}</p>
          </div>

          <div className="rounded-2xl border border-white/20 bg-white/10 p-5">
            <p className="mb-1 text-white/60">Username</p>
            <p className="font-semibold">{shortUsername ?? "Unknown"}</p>
          </div>

          <div className="rounded-2xl border border-white/20 bg-white/10 p-5 md:col-span-2">
            <p className="mb-1 text-white/60">Role</p>
            <p className="font-semibold">{capitalizedRole ?? "user"}</p>
          </div>
        </div>
        <div className="flex gap-5">
          <button
            type="button"
            onClick={handleLogout}
            className="cursor-pointer rounded-xl border border-white/20 bg-white/10 px-4 py-2
          font-semibold text-white transition hover:bg-white/20"
          >
            Sign Out
          </button>

          {!isDeleteConfirmVisible ? (
            <button
              type="button"
              onClick={showDeleteConfirmation}
              className="cursor-pointer rounded-xl border border-white/20 bg-red-600 px-4 py-2
              font-semibold text-white transition hover:bg-red-500"
            >
              Delete Account
            </button>
          ) : null}
        </div>

        {isDeleteConfirmVisible ? (
          <section className="mt-6 rounded-2xl border border-red-400 bg-red-900 p-5">
            <h2 className="text-lg font-semibold text-white">
              Delete account?
            </h2>
            <p className="mt-2">
              This permanently deletes your account and removes your connected
              library data. This action cannot be undone.
            </p>

            {deleteErrorMessage ? (
              <div className="mt-4 rounded-xl border border-red-300/20 bg-red-950/30 p-3  text-red-200">
                {deleteErrorMessage}
              </div>
            ) : null}

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleDeleteAccount}
                disabled={isDeletingAccount}
                className="cursor-pointer rounded-xl bg-red-600 px-4 py-2 font-semibold text-white transition hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isDeletingAccount ? "Deleting..." : "Yes, delete my account"}
              </button>

              <button
                type="button"
                onClick={hideDeleteConfirmation}
                disabled={isDeletingAccount}
                className="cursor-pointer rounded-xl border border-white/20 bg-white/10 px-4 py-2 font-semibold text-white transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Cancel
              </button>
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
