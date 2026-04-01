import { useState } from "react";
import { signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";
import type { User } from "firebase/auth";
import { auth, googleProvider, githubProvider } from "../firebaseConfig";
import { useEffect } from "react";

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [apiResponse, setApiResponse] = useState<string>("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  async function handleGoogleLogin(): Promise<void> {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Google login error:", error);
    }
  }

  async function handleGithubLogin(): Promise<void> {
    try {
      await signInWithPopup(auth, githubProvider);
    } catch (error) {
      console.error("Github login error:", error);
    }
  }

  async function handleLogout(): Promise<void> {
    await signOut(auth);
    setApiResponse("");
  }

  async function fetchProtectedLibrary(): Promise<void> {
    if (!auth.currentUser) {
      setApiResponse("Ingen användare inloggad.");
      return;
    }

    const idToken = await auth.currentUser.getIdToken();

    const response = await fetch(
      `${import.meta.env.VITE_API_BASE_URL}/library`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${idToken}`,
        },
      },
    );

    const data = await response.json();
    setApiResponse(JSON.stringify(data, null, 2));
  }

  return (
    <main style={{ padding: "2rem" }}>
      <h1>Firebase test</h1>

      {!user ? (
        <>
          <button onClick={handleGoogleLogin}>Logga in med Google</button>
          <button onClick={handleGithubLogin} style={{ marginLeft: "1rem" }}>
            Logga in med GitHub
          </button>
        </>
      ) : (
        <>
          <p>Inloggad som: {user.email ?? user.displayName ?? user.uid}</p>
          <button onClick={fetchProtectedLibrary}>Hämta /library</button>
          <button onClick={handleLogout} style={{ marginLeft: "1rem" }}>
            Logga ut
          </button>
        </>
      )}

      <pre style={{ textAlign: "left", marginTop: "2rem" }}>{apiResponse}</pre>
    </main>
  );
}

export default App;
