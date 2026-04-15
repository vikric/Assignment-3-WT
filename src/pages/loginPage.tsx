import LoginCard from "../components/login/loginCard";

/**
 * Renders the login page.
 *
 * @returns The login page component.
 */
export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 px-4">
      <LoginCard />
    </main>
  );
}
