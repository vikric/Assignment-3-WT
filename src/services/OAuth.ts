import { signInWithPopup, signOut } from "firebase/auth";
import { auth, googleProvider, githubProvider } from "../../firebaseConfig.ts";

/**
 * Starts Google OAuth popup.
 *
 * @returns Logged in users credentials from Firebase.
 * @throws Error during inlog.
 */
export async function signInWithGoogle() {
  return signInWithPopup(auth, googleProvider);
}

export async function signInWithGithub() {
  return signInWithPopup(auth, githubProvider);
}

/**
 * Logs out active user.
 *
 * @returns Promise which is deactivated on user logout.
 */
export async function logoutUser() {
  await signOut(auth);
}
