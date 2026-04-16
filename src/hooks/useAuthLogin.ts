import { useEffect, useState } from "react";
import type { AuthUser } from "../services/oAuth";
import { subscribeToAuthState } from "../services/oAuth";

type AuthState = {
  user: AuthUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
};

/**
 * Subscribes to cookie-based auth state and exposes a stable auth model.
 *
 * @returns Current auth state with loading flag.
 */
export function useAuthState(): AuthState {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const unsubscribe = subscribeToAuthState((authenticatedUser) => {
      setUser(authenticatedUser);
      setIsLoading(false);
    });

    return unsubscribe;
  }, []);

  return {
    user,
    isLoading,
    isAuthenticated: Boolean(user),
  };
}
