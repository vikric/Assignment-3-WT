import { linkWithPopup, signInWithPopup, signOut, type UserCredential } from "firebase/auth";
import { auth, githubProvider, googleProvider } from "../../firebaseConfig.ts";

/**
 * Signs in with Google when no user is currently authenticated.
 *
 * @returns Firebase user credential.
 */
export async function signInWithGoogle(): Promise<UserCredential> {
  return await signInWithPopup(auth, googleProvider);
}

/**
 * Signs in with GitHub when no user is currently authenticated.
 *
 * @returns Firebase user credential.
 */
export async function signInWithGithub(): Promise<UserCredential> {
  return await signInWithPopup(auth, githubProvider);
}

/**
 * Links Google to the currently signed-in Firebase user.
 *
 * @returns Firebase user credential after linking.
 * @throws Error if there is no signed-in user.
 */
export async function linkGoogleToCurrentUser(): Promise<UserCredential> {
  const currentUser = auth.currentUser;

  if (!currentUser) {
    throw new Error("No authenticated user found.");
  }

  return await linkWithPopup(currentUser, googleProvider);
}

/**
 * Links GitHub to the currently signed-in Firebase user.
 *
 * @returns Firebase user credential after linking.
 * @throws Error if there is no signed-in user.
 */
export async function linkGithubToCurrentUser(): Promise<UserCredential> {
  const currentUser = auth.currentUser;

  if (!currentUser) {
    throw new Error("No authenticated user found.");
  }

  return await linkWithPopup(currentUser, githubProvider);
}

/**
 * Returns true if the current user already has a specific provider linked.
 *
 * @param providerId Firebase provider id.
 * @returns True when the provider is linked.
 */
export function isProviderLinked(providerId: "google.com" | "github.com"): boolean {
  return auth.currentUser?.providerData.some((provider) => provider.providerId === providerId) ?? false;
}

/**
 * Signs out the current user.
 *
 * @returns Promise that resolves when sign-out is complete.
 */
export async function logoutUser(): Promise<void> {
  await signOut(auth);
}
