import { useEffect, useState } from "react";
import type { AuthUser } from "../services/oAuth";
import { subscribeToAuthState } from "../services/oAuth";

/**
 * Keeps React UI synced with cookie-based auth state.
 *
 * @returns Current authenticated user or null.
 */
export function useAuthUser(): AuthUser | null {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeToAuthState((authenticatedUser) => {
      setUser(authenticatedUser);
    });

    return unsubscribe;
  }, []);

  return user;
}
