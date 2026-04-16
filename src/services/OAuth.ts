const API_BASE_URL = import.meta.env.VITE_API_URL;

export type AuthUser = {
  id: number;
  username: string | null;
  role: string | null;
  email: string | null;
};

type AuthStateCallback = (user: AuthUser | null) => void;

/**
 * Starts GitHub OAuth by redirecting the browser to the API backend.
 *
 * @returns Nothing.
 */
export function signInWithGithub(): void {
  window.location.href = `${API_BASE_URL}/auth/github`;
}

/**
 * Fetches the currently authenticated user from the backend session cookie.
 *
 * A 401 response is expected when no user is logged in, so that case returns null
 * instead of being treated as an application error.
 *
 * @returns Authenticated user or null.
 */
export async function fetchCurrentUser(): Promise<AuthUser | null> {
  const response = await fetch(`${API_BASE_URL}/auth/me`, {
    method: "GET",
    credentials: "include",
  });

  if (response.status === 401) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Could not fetch current user. Status: ${response.status}`);
  }

  const result = await response.json();

  return result.user ?? null;
}

/**
 * Logs out the active user and clears the auth cookie on the server.
 *
 * @returns Promise that resolves when logout completes.
 */
export async function logoutUser(): Promise<void> {
  try {
    await fetch(`${API_BASE_URL}/auth/logout`, {
      method: "POST",
      credentials: "include",
    });
  } finally {
    notifyAuthChange();
  }
}

/**
 * Subscribes to authentication state changes.
 *
 * @param callback - Function receiving the current auth user.
 * @returns Cleanup function.
 */
export function subscribeToAuthState(callback: AuthStateCallback): () => void {
  const handleAuthChange = async (): Promise<void> => {
    try {
      const user = await fetchCurrentUser();
      callback(user);
    } catch (error) {
      console.error("Could not refresh auth state:", error);
      callback(null);
    }
  };

  void handleAuthChange();

  window.addEventListener("auth-change", handleAuthChange);

  return () => {
    window.removeEventListener("auth-change", handleAuthChange);
  };
}

/**
 * Emits a custom browser event so hooks can react to auth changes.
 *
 * @returns Nothing.
 */
export function notifyAuthChange(): void {
  window.dispatchEvent(new Event("auth-change"));
}
