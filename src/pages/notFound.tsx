import { Link } from "react-router";
import { FishingHook } from "lucide-react";

/**
 * Displays a 404 page when the user visits a route that does not exist.
 *
 * @returns Not found page component.
 */
export default function NotFoundPage() {
  return (
    <section
      className="flex min-h-screen items-center justify-center bg-linear-to-br
    from-slate-950 via-indigo-950 to-slate-900 px-6 text-white"
    >
      <div className="max-w-lg rounded-2xl border border-white/10 bg-white/20 p-8 text-center">
        <h1 className="text-4xl font-semibold text-yellow-300">404</h1>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-red-600">
          Page could not be found
        </h1>

        <div className="mt-8 flex flex-wrap items-center justify-center ">
          <Link
            to="/login"
            className="flex items-center gap-2 rounded-xl bg-indigo-500 px-10 py-3 font-medium hover:bg-indigo-400"
          >
            <span>Get over here!</span>
            <FishingHook className="h-6 w-6" />
          </Link>
        </div>
      </div>
    </section>
  );
}
