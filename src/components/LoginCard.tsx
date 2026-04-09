import { useState } from "react";
import { useNavigate } from "react-router";
import type { UserCredential } from "firebase/auth";
import { signInWithGoogle, signInWithGithub } from "../services/OAuth.ts";

/**
 * Renders inlogwindow with Google & Github OAuth
 *
 * @returns Renders login-component.
 */
export default function LoginCard() {
  const navigate = useNavigate();
  const [isSigningIn, setIsSigningIn] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");

  /**
   * Handles sign-in with a selected OAuth provider.
   *
   * @param signInMethod Function that performs the OAuth sign-in.
   * @param providerName Name of the provider used for user-facing error messages.
   * @returns Promise that resolves when login handling is complete.
   */
  async function handleOAuthLogin(signInMethod: () => Promise<UserCredential>, providerName: string): Promise<void> {
    try {
      setIsSigningIn(true);
      setErrorMessage("");

      const userCredential = await signInMethod();

      const firebaseToken = await userCredential.user.getIdToken();
      const providerId = userCredential.providerId;
      console.log("User logged in with provider", providerId);
      console.log("User logged in:", userCredential.user);

      const response = await fetch("http://localhost:8080/auth/oauth", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          idToken: firebaseToken,
          provider: providerId
        }),
      });

      const data = await response.json();
      localStorage.setItem("access_token", data.access_token);

      navigate("/dashboard");
    } catch (error) {
      console.error(`${providerName}-Login failure:`, error);
      setErrorMessage(`Could not log in with ${providerName}. Try again.`);
    } finally {
      setIsSigningIn(false);
    }
  }

  /**
   * Starts Google sign-in flow.
   *
   * @returns Promise that resolves when login handling is complete.
   */
  async function handleGoogleLogin(): Promise<void> {
    await handleOAuthLogin(signInWithGoogle, "Google");
  }

  /**
   * Starts GitHub sign-in flow.
   *
   * @returns Promise that resolves when login handling is complete.
   */
  async function handleGithubLogin(): Promise<void> {
    await handleOAuthLogin(signInWithGithub, "GitHub");
  }

  return (
    <div className="w-full max-w-md rounded-2xl border border-white/20 bg-white/10 p-8 text-center shadow-2xl backdrop-blur-sm">
      <img src="/pictures/GameIcon.png" alt="GameHub logo" width={150} className="mx-auto p-0" />

      <h1 className="mb-2 text-3xl font-bold text-white">GameHub</h1>
      <p className="mb-6 text-white/80">Sign in to access your gaming library</p>

      <div className="my-4 h-px bg-white/20" />

      <div className="space-y-3">
        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={isSigningIn}
          className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 font-semibold text-white transition hover:bg-white/20 cursor-pointer"
        >
          {isSigningIn ? "Signing in..." : "Continue with Google"}
        </button>

        <button
          type="button"
          onClick={handleGithubLogin}
          disabled={isSigningIn}
          className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 font-semibold text-white transition hover:bg-white/20 cursor-pointer"
        >
          {isSigningIn ? "Signing in..." : "Continue with GitHub"}
        </button>
      </div>

      {errorMessage ? <p className="mt-4 text-sm text-red-300">{errorMessage}</p> : null}
    </div>
  );
}
