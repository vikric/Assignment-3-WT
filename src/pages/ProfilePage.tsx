import { useAuthUser } from "../hooks/useAuthUser";
import { useProfileProviders } from "../hooks/useProfileProviders";

import ProviderCard from "../components/ProviderCard";

/**
 * Sida för att visa användarprofil och hantera providers.
 *
 * Returvärde:
 * - React-komponent
 */
export default function ProfilePage() {
  const currentUser = useAuthUser();
  const {
    isSubmitting,
    hasGoogleLinked,
    hasGithubLinked,
    handleLinkGoogle,
    handleUnlinkGoogle,
    handleLinkGithub,
    handleUnlinkGithub,
  } = useProfileProviders(currentUser);

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-purple-900 px-4 py-10">
        <div className="mx-auto max-w-2xl rounded-3xl border border-white/20 bg-white/10 p-8 text-center text-white shadow-2xl backdrop-blur-sm">
          <h1 className="mb-2 text-2xl font-bold">Konto</h1>
          <p className="text-white/80">Ingen användare är inloggad.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-purple-900 px-4 py-10">
      <div className="mx-auto max-w-3xl rounded-3xl border border-white/20 bg-white/10 p-8 text-white shadow-2xl backdrop-blur-sm">
        <div className="mb-4">
          <h2 className="text-xl font-semibold">Login methods</h2>
          <p className="mt-1 text-sm text-white/70">Link or unlink the methods you want to use for login.</p>
          <p>{currentUser.displayName}</p>
          <p>{currentUser.email}</p>
        </div>

        <div className="space-y-4">
          <ProviderCard
            title="Google"
            isLinked={hasGoogleLinked}
            isSubmitting={isSubmitting}
            onLink={handleLinkGoogle}
            onUnlink={handleUnlinkGoogle}
          />

          <ProviderCard
            title="GitHub"
            isLinked={hasGithubLinked}
            isSubmitting={isSubmitting}
            onLink={handleLinkGithub}
            onUnlink={handleUnlinkGithub}
          />
        </div>
      </div>
    </div>
  );
}
