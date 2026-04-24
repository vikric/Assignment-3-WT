import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { fetchCurrentUser, notifyAuthChange } from "../services/OAuth";

/**
 * Handles the OAuth callback redirect from the backend.
 *
 * The backend has already set the HttpOnly cookie. This page only verifies
 * that the session exists and redirects onward.
 *
 * @returns React component.
 */
export default function OAuthCallbackPage() {
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function completeLogin(): Promise<void> {
      try {
        const user = await fetchCurrentUser();

        if (!user) {
          setErrorMessage(
            "OAuth login completed, but no authenticated session was found.",
          );
          return;
        }

        notifyAuthChange();
        navigate("/dashboard", { replace: true });
      } catch (error) {
        console.error("OAuth callback failed:", error);
        setErrorMessage("Could not complete OAuth login.");
      }
    }

    completeLogin();
  }, [navigate]);

  if (errorMessage) {
    return (
      <main className="min-h-screen bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 px-6 py-8 text-white">
        <section className="mx-auto max-w-2xl rounded-2xl border border-red-400/20 bg-red-500/10 p-6">
          <h1 className="text-2xl font-bold">OAuth login failed</h1>
          <p className="mt-2 text-red-200">{errorMessage}</p>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 px-6 py-8 text-white">
      <section className="mx-auto max-w-2xl rounded-2xl border border-white/10 bg-white/5 p-6">
        <p className="text-white/80">Completing login...</p>
      </section>
    </main>
  );
}
