import { useAuthUser } from "../hooks/useAuthUser";
import { useProfileProviders } from "../hooks/useProfileProviders";
import ProviderCard from "../components/profile/providerCard";
import { deleteCurrentUser } from "../services/oAuth";

export default function ProfilePage() {
  const currentUser = useAuthUser();

  const {
    activeProviderAction,
    successMessage,
    errorMessage,
    hasGoogleLinked,
    hasGithubLinked,
    handleLinkGoogle,
    handleUnlinkGoogle,
    handleLinkGithub,
    handleUnlinkGithub,
  } = useProfileProviders(currentUser);

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 px-4 py-10">
        <div className="mx-auto max-w-2xl rounded-3xl border border-white/20 bg-white/10 p-8 text-center text-white shadow-2xl backdrop-blur-sm">
          <h1 className="mb-2 text-2xl font-bold">Konto</h1>
          <p className="text-white/80">Ingen användare är inloggad.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 px-4 py-10">
      <div className="mx-auto max-w-3xl rounded-3xl border border-white/20 bg-white/10 p-8 text-white shadow-2xl backdrop-blur-sm">
        <div className="px-4 py-10 text-center">
          <h1 className="text-3xl font-bold ">My Account</h1>
          <p className="mt-2 text-white/70 ">Manage your profile & inlog methods</p>
        </div>
        <div className="mb-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-white/20 bg-white/10 p-5">
            <p className="mb-1 text-sm text-white/60">Namn</p>
            <p className="font-semibold">{currentUser.displayName ?? "Unknown"}</p>
          </div>

          <div className="rounded-2xl border border-white/20 bg-white/10 p-5">
            <p className="mb-1 text-sm text-white/60">E-post</p>
            <p className="font-semibold">{currentUser.email ?? "Unknown"}</p>
          </div>

          <div className="rounded-2xl border border-white/20 bg-white/10 p-5 md:col-span-2">
            <p className="mb-1 text-sm text-white/60">User ID</p>
            <p className="break-all font-mono text-sm text-white/85">{currentUser.uid}</p>
          </div>
        </div>
        <div className="space-y-4">
          <ProviderCard
            title="Google"
            isLinked={hasGoogleLinked}
            isWorking={activeProviderAction === "google-link" || activeProviderAction === "google-unlink"}
            onLink={handleLinkGoogle}
            onUnlink={handleUnlinkGoogle}
          />

          <ProviderCard
            title="GitHub"
            isLinked={hasGithubLinked}
            isWorking={activeProviderAction === "github-link" || activeProviderAction === "github-unlink"}
            onLink={handleLinkGithub}
            onUnlink={handleUnlinkGithub}
          />

          <button
            type="button"
            onClick={deleteCurrentUser}
            className="rounded-xl border border-white/20 bg-white/10 px-4 py-2 font-semibold text-white transition hover:bg-white/20 cursor-pointer"
          >
            {`Delete account`}
          </button>
        </div>

        {successMessage ? (
          <div className="mt-6 rounded-2xl border border-emerald-300/20 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200">
            {successMessage}
          </div>
        ) : null}

        {errorMessage ? (
          <div className="mt-6 rounded-2xl border border-red-300/20 bg-red-400/10 px-4 py-3 text-sm text-red-200">
            {errorMessage}
          </div>
        ) : null}
      </div>
    </div>
  );
}
