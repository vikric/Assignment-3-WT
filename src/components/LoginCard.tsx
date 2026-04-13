import { useState } from "react";
import { useNavigate } from "react-router";
import type { UserCredential } from "firebase/auth";
import {
  isProviderLinked,
  linkGithubToCurrentUser,
  linkGoogleToCurrentUser,
  signInWithGithub,
  signInWithGoogle,
} from "../services/OAuth.ts";
import { auth } from "../../firebaseConfig.ts";

/**
 * Renders login card with sign-in and provider-linking support.
 *
 * @returns Login component.
 */
export default function LoginCard() {
  const navigate = useNavigate();

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");

  const isLoggedIn = Boolean(auth.currentUser);
  const hasGoogleLinked = isProviderLinked("google.com");
  const hasGithubLinked = isProviderLinked("github.com");

  /**
   * Sends Firebase token to backend and completes app login.
   *
   * @param userCredential Firebase user credential.
   * @returns Promise that resolves when login is complete.
   */
  async function completeLogin(userCredential: UserCredential): Promise<void> {
    const firebaseToken = await userCredential.user.getIdToken();
    console.log(firebaseToken);
    const response = await fetch("http://localhost:3000/auth/oauth", {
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
   * Handles Google button click.
   * If no user is signed in, it signs in with Google.
   * If a user is already signed in, it links Google to that account instead.
   *
   * @returns Promise that resolves when the action is complete.
   */
  async function handleGoogleAction(): Promise<void> {
    try {
      setIsSubmitting(true);
      setErrorMessage("");

      const currentUser = auth.currentUser;
      const userCredential =
        currentUser && !isProviderLinked("google.com") ? await linkGoogleToCurrentUser() : await signInWithGoogle();

      await completeLogin(userCredential);
    } catch (error) {
      console.error(error);
      setErrorMessage("Could not login with Google. Try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  /**
   * Handles GitHub button click.
   * If no user is signed in, it signs in with GitHub.
   * If a user is already signed in, it links GitHub to that account instead.
   *
   * @returns Promise that resolves when the action is complete.
   */
  async function handleGithubAction(): Promise<void> {
    try {
      setIsSubmitting(true);
      setErrorMessage("");

      const currentUser = auth.currentUser;
      const userCredential =
        currentUser && !isProviderLinked("github.com") ? await linkGithubToCurrentUser() : await signInWithGithub();

      await completeLogin(userCredential);
    } catch (error) {
      console.error(error);
      setErrorMessage("Could not login with GitHub. Try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  /*   console.log("isSubmitting: ", isSubmitting);
  console.log("isLoggedIn: ", isLoggedIn);
  console.log("hasGithubLinked: ", hasGithubLinked);
  console.log("hasGoogleLinked: ", hasGoogleLinked);
  console.log(auth.currentUser); */
  return (
    <div className="w-full max-w-md rounded-2xl border border-white/20 bg-white/10 p-8 text-center shadow-2xl backdrop-blur-sm">
      <img src="/pictures/GameIcon.png" alt="GameHub logo" width={150} className="mx-auto p-0" />

      <h1 className="mb-2 text-3xl font-bold text-white">GameHub</h1>
      <p className="mb-6 text-white/80">
        {isLoggedIn ? "Link another sign-in method to your account" : "Sign in to access your gaming library"}
      </p>

      <div className="my-4 h-px bg-white/20" />

      <div className="space-y-3">
        <button
          type="button"
          onClick={handleGoogleAction}
          disabled={isSubmitting || (isLoggedIn && hasGoogleLinked)}
          className="w-full cursor-pointer rounded-xl border border-white/20 bg-white/10 px-4 py-3 font-semibold text-white transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting
            ? "Working..."
            : isLoggedIn
              ? hasGoogleLinked
                ? "Google already linked"
                : "Link Google"
              : "Login with Google"}
        </button>

        <button
          type="button"
          onClick={handleGithubAction}
          disabled={isSubmitting || (isLoggedIn && hasGithubLinked)}
          className="w-full cursor-pointer rounded-xl border border-white/20 bg-white/10 px-4 py-3 font-semibold text-white transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting
            ? "Working..."
            : isLoggedIn
              ? hasGithubLinked
                ? "GitHub already linked"
                : "Link GitHub"
              : "Login with GitHub"}
        </button>
      </div>

      {errorMessage ? <p className="mt-4 text-sm text-red-300">{errorMessage}</p> : null}
    </div>
  );
}
