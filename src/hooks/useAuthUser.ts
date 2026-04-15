import { useEffect, useState } from "react";
import type { User } from "firebase/auth";
import { subscribeToAuthState } from "../services/oAuth";

/**
 * Håller React-UI synkat med Firebase auth state.
 *
 * @returns Aktuell användare eller null.
 */
export function useAuthUser(): User | null {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeToAuthState((firebaseUser) => {
      setUser(firebaseUser);
    });

    return unsubscribe;
  }, []);

  return user;
}
