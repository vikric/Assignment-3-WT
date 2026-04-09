import LoginCard from "../components/LoginCard";

/**
 * Renders the login page.
 *
 * @returns The login page component.
 */
export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-linear-to-br from-purple-800 via-blue-900 to-slate-950 px-4">
      <LoginCard />
    </main>
  );
}