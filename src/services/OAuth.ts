import { GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import { auth, googleProvider, githubProvider } from "../../firebaseConfig.ts";

/**
 * Startar Google OAuth-inloggning via popup.
 *
 * @returns Inloggad användares credentials från Firebase.
 * @throws Vid fel under inloggning.
 */
export async function signInWithGoogle() {
  return signInWithPopup(auth, googleProvider);
}

export async function signInWithGithub() {
  return signInWithPopup(auth, githubProvider);
}

/**
 * Loggar ut den aktuella användaren.
 *
 * @returns En Promise som avslutas när användaren är utloggad.
 */
export async function logoutUser() {
  await signOut(auth);
}
