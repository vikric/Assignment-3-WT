import { useEffect, useState } from "react";
import { onAuthStateChanged, type User } from "firebase/auth";
import { auth } from "../../firebaseConfig";

/**
 * Represents the resolved authentication state.
 */
type AuthState = {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
};

/**
 * Subscribes to Firebase auth state and exposes a stable auth model.
 *
 * @returns Current auth state with loading flag.
 */
export function useAuthState(): AuthState {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setIsLoading(false);
    });

    return unsubscribe;
  }, []);

  return {
    user,
    isLoading,
    isAuthenticated: user !== null,
  };
}
