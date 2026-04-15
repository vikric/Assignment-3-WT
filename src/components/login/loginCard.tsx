import { useState } from "react";
import { useNavigate } from "react-router";
import type { AuthError, UserCredential } from "firebase/auth";
import { signInWithGithub, signInWithGoogle } from "../../services/oAuth";

/**
 * Firebase auth-fel med kodfält.
 */
type FirebaseAuthError = AuthError & {
  code: string;
};

/**
 * Login-kort som enbart hanterar inloggning.
 *
 * @returns React-komponent.
 */
export default function LoginCard() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  /**
   * Skickar Firebase-token till backend och avslutar app-login.
   *
   * @param userCredential Firebase user credential.
   * @returns Promise<void>
   */
  async function completeLogin(userCredential: UserCredential): Promise<void> {
    const url = import.meta.env.VITE_API_URL
    const firebaseToken = await userCredential.user.getIdToken();

    const response = await fetch(`${url}/auth/oauth`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ idToken: firebaseToken }),
    });

    if (!response.ok) {
      throw new Error("Backend authentication failed.");
    }

    const data = await response.json();

    if (!data.access_token) {
      throw new Error("Missing access token.");
    }

    localStorage.setItem("access_token", data.access_token);
    navigate("/dashboard");
  }

  /**
   * Översätter Firebase-fel till användarvänliga meddelanden.
   *
   * @param error Okänt fel.
   * @returns Felmeddelande för UI.
   */
  function getAuthErrorMessage(error: unknown): string {
    const firebaseError = error as FirebaseAuthError;

    switch (firebaseError?.code) {
      case "auth/account-exists-with-different-credential":
        return "Det finns redan ett konto med samma e-postadress. Logga in med din befintliga metod först och länka sedan den andra metoden i kontoinställningar.";
      case "auth/popup-closed-by-user":
        return "Inloggningsfönstret stängdes innan inloggningen slutfördes.";
      case "auth/cancelled-popup-request":
        return "En annan inloggning pågår redan.";
      default:
        return "Kunde inte logga in. Försök igen.";
    }
  }

  /**
   * Hanterar Google-login.
   *
   * @returns Promise<void>
   */
  async function handleGoogleLogin(): Promise<void> {
    try {
      setIsSubmitting(true);
      setErrorMessage("");

      const userCredential = await signInWithGoogle();
      await completeLogin(userCredential);
    } catch (error) {
      console.error(error);
      setErrorMessage(getAuthErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  }

  /**
   * Hanterar GitHub-login.
   *
   * @returns Promise<void>
   */
  async function handleGithubLogin(): Promise<void> {
    try {
      setIsSubmitting(true);
      setErrorMessage("");

      const userCredential = await signInWithGithub();
      await completeLogin(userCredential);
    } catch (error) {
      console.error(error);
      setErrorMessage(getAuthErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="w-full max-w-md rounded-2xl border border-white/20 bg-white/15 p-8 text-center">
      <img src="/pictures/GameIcon.png" alt="GameHub logo" width={150} className="mx-auto p-0" />

      <h1 className="mb-2 text-3xl font-bold text-white">GameHub</h1>
      <p className="mb-6 text-white/80">Sign in to access your gaming library</p>

      <div className="my-4 h-px bg-white/20" />

      <div className="space-y-3">
        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={isSubmitting}
          className="w-full cursor-pointer rounded-xl border border-white/20 bg-white/10 px-4 py-3 font-semibold text-white transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? "Working..." : "Login with Google"}
        </button>

        <button
          type="button"
          onClick={handleGithubLogin}
          disabled={isSubmitting}
          className="w-full cursor-pointer rounded-xl border border-white/20 bg-white/10 px-4 py-3 font-semibold text-white transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? "Working..." : "Login with GitHub"}
        </button>
      </div>

      {errorMessage ? <p className="mt-4 text-sm text-red-300">{errorMessage}</p> : null}
    </div>
  );
}
