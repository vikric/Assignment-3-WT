import {
  linkWithPopup,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  unlink,
  deleteUser,
  type User,
  type UserCredential,
} from "firebase/auth";
import { auth, githubProvider, googleProvider } from "../../firebaseConfig";

/**
 * Sign in user with Google via popup.
 *
 * @returns Firebase user credential.
 */
export async function signInWithGoogle(): Promise<UserCredential> {
  return await signInWithPopup(auth, googleProvider);
}

/**
 * Sign in user with GitHub via popup.
 *
 * @returns Firebase user credential.
 */
export async function signInWithGithub(): Promise<UserCredential> {
  return await signInWithPopup(auth, githubProvider);
}

/**
 * Links Google to signed in user.
 *
 * @returns Firebase user credential after linking.
 * @throws Error om ingen användare är inloggad.
 */
export async function linkGoogleToCurrentUser(): Promise<UserCredential> {
  const currentUser = auth.currentUser;

  if (!currentUser) {
    throw new Error("No authenticated user found.");
  }

  return await linkWithPopup(currentUser, googleProvider);
}

/**
 * Länkar GitHub till den aktuellt inloggade användaren.
 *
 * @returns Firebase user credential efter länkning.
 * @throws Error om ingen användare är inloggad.
 */
export async function linkGithubToCurrentUser(): Promise<UserCredential> {
  const currentUser = auth.currentUser;

  if (!currentUser) {
    throw new Error("No authenticated user found.");
  }

  return await linkWithPopup(currentUser, githubProvider);
}

/**
 * Tar bort Google från den aktuella användaren.
 *
 * @returns Promise<void>
 * @throws Error om ingen användare är inloggad.
 */
export async function unlinkGoogleFromCurrentUser(): Promise<void> {
  const currentUser = auth.currentUser;

  if (!currentUser) {
    throw new Error("No authenticated user found.");
  }

  await unlink(currentUser, "google.com");
}

/**
 * Tar bort GitHub från den aktuella användaren.
 *
 * @returns Promise<void>
 * @throws Error om ingen användare är inloggad.
 */
export async function unlinkGithubFromCurrentUser(): Promise<void> {
  const currentUser = auth.currentUser;

  if (!currentUser) {
    throw new Error("No authenticated user found.");
  }

  await unlink(currentUser, "github.com");
}

/**
 * Returnerar true om providern redan är länkad till aktuell användare.
 *
 * @param providerId Firebase provider-id.
 * @returns True om providern är länkad.
 */
export function isProviderLinked(providerId: "google.com" | "github.com"): boolean {
  return auth.currentUser?.providerData.some((provider) => provider.providerId === providerId) ?? false;
}

/**
 * Loggar ut den aktuella användaren.
 *
 * @returns Promise<void>
 */
export async function logoutUser(): Promise<void> {
  await signOut(auth);
}

/**
 * Deletes active user.
 *
 * @returns Promise<void>
 */
export async function deleteCurrentUser(): Promise<void> {
  const currentUser = auth.currentUser;
  if (!currentUser) {
    throw new Error("No user found.");
  }

  await deleteUser(currentUser);
}

/**
 * Hämtar aktuell Firebase-användare.
 *
 * @returns User eller null.
 */
export function getCurrentUser(): User | null {
  return auth.currentUser;
}

/**
 * Prenumererar på auth-state-förändringar.
 *
 * @param callback Callback som får aktuell användare.
 * @returns Funktion för att avregistrera lyssnaren.
 */
export function subscribeToAuthState(callback: (user: User | null) => void): () => void {
  return onAuthStateChanged(auth, callback);
}

export function getLinkedProviderIds(): string[] {
  return auth.currentUser?.providerData.map((provider) => provider.providerId) ?? [];
}

/**
 * Laddar om aktuell användare från Firebase och returnerar uppdaterade provider-id:n.
 *
 * Returvärde:
 * - Lista med uppdaterade provider-id:n
 */
export async function reloadCurrentUserProviders(): Promise<string[]> {
  const currentUser = auth.currentUser;

  if (!currentUser) {
    return [];
  }

  await currentUser.reload();

  return currentUser.providerData.map((provider) => provider.providerId);
}
