type LoginCardProps = {
  onSubmit?: React.SubmitEventHandler<HTMLFormElement>;
};

/**
 * Visar själva inloggningsrutan.
 *
 * @param onSubmit Callback som körs när formuläret skickas.
 * @returns JSX för inloggningskomponenten.
 */
function LoginCard({ onSubmit }: LoginCardProps) {
  return (
    <div className="w-full max-w-md rounded-2xl border border-white/20 bg-white/10 p-8 shadow-2xl backdrop-blur-sm">
      <img src="pictures/GameIcon.png" alt="Bild" width={150} className="mx-auto p-0" />
      <h1 className="mb-2 text-3xl font-bold text-white text-center">GameHub</h1>
      <p className="mb-6 text-white/80 text-center">Sign in to access your gaming library</p>

      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium text-white ">
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-white/50"
          />
        </div>

        <div>
          <label htmlFor="password" className="mb-2 block text-sm font-medium text-white">
            Password
          </label>
          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-white/50"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-gradient-to-r from-fuchsia-600 to-violet-500 px-4 py-3 font-semibold text-white"
        >
          Sign In
        </button>
      </form>
    </div>
  );
}

export default LoginCard;
