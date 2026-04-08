import { useState } from "react";
import { signInWithGoogle, signInWithGithub } from "../services/OAuth.ts";

type LoginCardProps = {
  onEmailSubmit?: React.SubmitEventHandler<HTMLFormElement>;
};

/**
 * Visar inloggningsrutan och erbjuder Google-inloggning.
 *
 * @param onEmailSubmit Hanterare för vanligt formulär-submit.
 * @returns Renderad login-komponent.
 */
export default function LoginCard({ onEmailSubmit }: LoginCardProps) {
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>("");

  /**
   * Hanterar Google OAuth via Firebase.
   *
   * @returns Promise som avslutas när inloggningen är klar.
   */
  async function handleGoogleLogin(): Promise<void> {
    try {
      setIsSigningIn(true);
      setErrorMessage("");

      const userCredential = await signInWithGoogle();
      console.log("Inloggad användare:", userCredential.user);
    } catch (error) {
      console.error("Google login misslyckades:", error);
      setErrorMessage("Kunde inte logga in med Google. Försök igen.");
    } finally {
      setIsSigningIn(false);
    }
  }

  async function handleGithubLogin(): Promise<void> {
    try {
      setIsSigningIn(true);
      setErrorMessage("");

      const userCredential = await signInWithGithub();
      console.log("Inloggad användare:", userCredential.user);
    } catch (error) {
      console.error("Google login misslyckades:", error);
      setErrorMessage("Kunde inte logga in med Google. Försök igen.");
    } finally {
      setIsSigningIn(false);
    }
  }

  return (
    <div className="w-full max-w-md rounded-2xl border border-white/20 bg-white/10 p-8 shadow-2xl backdrop-blur-sm">
      <img
        src="pictures/GameIcon.png"
        alt="Bild"
        width={150}
        className="mx-auto p-0"
      />
      ;<h1 className="mb-2 text-3xl font-bold text-white">GameHub</h1>
      <p className="mb-6 text-white/80">
        Sign in to access your gaming library
      </p>
      <div className="my-4 h-px bg-white/20" />
      <button
        type="button"
        onClick={handleGoogleLogin}
        disabled={isSigningIn}
        className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 font-semibold text-white transition hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSigningIn ? "Signing in..." : "Continue with Google"}
      </button>
      <button
        type="button"
        onClick={handleGithubLogin}
        disabled={isSigningIn}
        className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 font-semibold text-white transition hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSigningIn ? "Signing in..." : "Continue with GitHub"}
      </button>
      {errorMessage ? (
        <p className="mt-4 text-sm text-red-300">{errorMessage}</p>
      ) : null}
    </div>
  );
}
