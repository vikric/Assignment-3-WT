import LoginCard from "../components/LoginCard";

/**
 * Renderar sidan som innehåller login-vyn.
 *
 * @returns JSX för login-sidan.
 */
export default function LoginPage() {
  /**
   * Hanterar submit från login-formuläret.
   *
   * @param event Reacts submit-event för formuläret.
   * @returns Ingenting.
   */
  const handleSubmit: React.SubmitEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();
    console.log("Login submitted");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-800 via-blue-900 to-slate-950 px-4">
      <LoginCard onSubmit={handleSubmit} />
    </main>
  );
}
