import { useState } from "react";
import { signInWithGithub } from "../../services/OAuth";
import gameIcon from "../../assets/GameIcon.png";

/**
 * Login card for OAuth-based sign-in.
 *
 * @returns React component.
 */
export default function LoginCard() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  /**
   * Starts the GitHub OAuth login flow.
   *
   * The OAuth redirect and authorization code exchange are handled by the API.
   *
   * @returns Nothing.
   */
  function handleGithubLogin(): void {
    setIsSubmitting(true);
    signInWithGithub();
  }

  return (
    <div className="w-full max-w-md rounded-2xl border border-white/20 bg-white/15 p-8 text-center">
      <img
        src={gameIcon}
        alt="GameHub logo"
        width={150}
        loading="eager"
        fetchPriority="high"
        className="mx-auto p-0"
      />
      <h1 className="mb-2 text-3xl font-bold text-white">GameHub</h1>
      <p className="mb-6 text-white/80">
        Sign in to access your gaming library
      </p>

      <div className="my-4 h-px bg-white/20" />

      <div className="space-y-3">
        <button
          type="button"
          onClick={handleGithubLogin}
          disabled={isSubmitting}
          className="w-full cursor-pointer rounded-xl border border-white/20 bg-white/10 px-4 py-3
          font-semibold text-white transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? "Redirecting..." : "Login with GitHub"}
        </button>
      </div>
    </div>
  );
}
