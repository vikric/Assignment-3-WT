import { useMemo, useState } from "react";
import {
  isProviderLinked,
  linkGithubToCurrentUser,
  linkGoogleToCurrentUser,
  unlinkGithubFromCurrentUser,
  unlinkGoogleFromCurrentUser,
} from "../services/OAuth";
import { useAuthUser } from "../hooks/useAuthUser";

/**
 * Profilsida för att hantera användarinfo och länkade inloggningsmetoder.
 *
 * Returvärde:
 * - React-komponent
 */
export default function ProfilePage() {
  const currentUser = useAuthUser();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const hasGoogleLinked = useMemo(
    () => isProviderLinked("google.com"),
    [currentUser]
  );

  const hasGithubLinked = useMemo(
    () => isProviderLinked("github.com"),
    [currentUser]
  );

  /**
   * Återställer alla UI-meddelanden.
   *
   * Returvärde:
   * - void
   */
  function resetMessages(): void {
    setSuccessMessage("");
    setErrorMessage("");
  }

  /**
   * Länkar Google till aktuellt konto.
   *
   * Returvärde:
   * - Promise<void>
   */
  async function handleLinkGoogle(): Promise<void> {
    try {
      setIsSubmitting(true);
      resetMessages();

      await linkGoogleToCurrentUser();
      setSuccessMessage("Google är nu länkat till ditt konto.");
    } catch (error) {
      console.error("Kunde inte länka Google:", error);
      setErrorMessage("Kunde inte länka Google.");
    } finally {
      setIsSubmitting(false);
    }
  }

  /**
   * Länkar GitHub till aktuellt konto.
   *
   * Returvärde:
   * - Promise<void>
   */
  async function handleLinkGithub(): Promise<void> {
    try {
      setIsSubmitting(true);
      resetMessages();

      await linkGithubToCurrentUser();
      setSuccessMessage("GitHub är nu länkat till ditt konto.");
    } catch (error) {
      console.error("Kunde inte länka GitHub:", error);
      setErrorMessage("Kunde inte länka GitHub.");
    } finally {
      setIsSubmitting(false);
    }
  }

  /**
   * Tar bort Google från aktuellt konto.
   *
   * Returvärde:
   * - Promise<void>
   */
  async function handleUnlinkGoogle(): Promise<void> {
    try {
      setIsSubmitting(true);
      resetMessages();

      await unlinkGoogleFromCurrentUser();
      setSuccessMessage("Google har tagits bort från ditt konto.");
    } catch (error) {
      console.error("Kunde inte ta bort Google:", error);
      setErrorMessage("Kunde inte ta bort Google.");
    } finally {
      setIsSubmitting(false);
    }
  }

  /**
   * Tar bort GitHub från aktuellt konto.
   *
   * Returvärde:
   * - Promise<void>
   */
  async function handleUnlinkGithub(): Promise<void> {
    try {
      setIsSubmitting(true);
      resetMessages();

      await unlinkGithubFromCurrentUser();
      setSuccessMessage("GitHub har tagits bort från ditt konto.");
    } catch (error) {
      console.error("Kunde inte ta bort GitHub:", error);
      setErrorMessage("Kunde inte ta bort GitHub.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-purple-800 px-4 py-10">
        <div className="mx-auto max-w-2xl rounded-3xl border border-white/20 bg-white/10 p-8 text-center text-white shadow-2xl backdrop-blur-sm">
          <h1 className="mb-2 text-2xl font-bold">Konto</h1>
          <p className="text-white/80">Ingen användare är inloggad.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-purple-800 px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <div className="rounded-3xl border border-white/20 bg-white/10 p-8 text-white shadow-2xl backdrop-blur-sm">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full border border-white/20 bg-white/10 text-2xl font-bold">
              {currentUser.displayName?.charAt(0)?.toUpperCase() ??
                currentUser.email?.charAt(0)?.toUpperCase() ??
                "U"}
            </div>

            <h1 className="text-3xl font-bold">Mitt konto</h1>
            <p className="mt-2 text-white/70">
              Hantera din profil och dina inloggningsmetoder
            </p>
          </div>

          <div className="mb-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-white/20 bg-white/10 p-5">
              <p className="mb-1 text-sm text-white/60">Namn</p>
              <p className="font-semibold">
                {currentUser.displayName ?? "Ej angivet"}
              </p>
            </div>

            <div className="rounded-2xl border border-white/20 bg-white/10 p-5">
              <p className="mb-1 text-sm text-white/60">E-post</p>
              <p className="font-semibold">{currentUser.email ?? "Ej angiven"}</p>
            </div>

            <div className="rounded-2xl border border-white/20 bg-white/10 p-5 md:col-span-2">
              <p className="mb-1 text-sm text-white/60">User ID</p>
              <p className="break-all font-mono text-sm text-white/85">
                {currentUser.uid}
              </p>
            </div>
          </div>

          <div className="mb-4">
            <h2 className="text-xl font-semibold">Inloggningsmetoder</h2>
            <p className="mt-1 text-sm text-white/70">
              Koppla eller ta bort de metoder du vill använda för att logga in.
            </p>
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
    </div>
  );
}

type ProviderCardProps = {
  title: string;
  isLinked: boolean;
  isSubmitting: boolean;
  onLink: () => Promise<void>;
  onUnlink: () => Promise<void>;
};

/**
 * Visar ett kort för en auth-provider med status och åtgärdsknapp.
 *
 * Parametrar:
 * - title: provider-namn
 * - isLinked: om providern är länkad
 * - isSubmitting: om en operation pågår
 * - onLink: funktion för att länka provider
 * - onUnlink: funktion för att ta bort provider
 *
 * Returvärde:
 * - React-komponent
 */
function ProviderCard({
  title,
  isLinked,
  isSubmitting,
  onLink,
  onUnlink,
}: ProviderCardProps) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-white/20 bg-white/10 p-5 md:flex-row md:items-center md:justify-between">
      <div>
        <div className="flex items-center gap-3">
          <h3 className="text-lg font-semibold">{title}</h3>
          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              isLinked
                ? "border border-emerald-300/20 bg-emerald-400/10 text-emerald-200"
                : "border border-white/15 bg-white/10 text-white/70"
            }`}
          >
            {isLinked ? "Linked" : "Not linked"}
          </span>
        </div>

        <p className="mt-2 text-sm text-white/70">
          {isLinked
            ? `${title} är kopplat till ditt konto.`
            : `Koppla ${title} för att kunna logga in med den metoden.`}
        </p>
      </div>

      {isLinked ? (
        <button
          type="button"
          onClick={onUnlink}
          disabled={isSubmitting}
          className="rounded-xl border border-white/20 bg-white/10 px-4 py-2 font-semibold text-white transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? "Arbetar..." : `Unlink ${title}`}
        </button>
      ) : (
        <button
          type="button"
          onClick={onLink}
          disabled={isSubmitting}
          className="rounded-xl border border-white/20 bg-white/10 px-4 py-2 font-semibold text-white transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? "Arbetar..." : `Link ${title}`}
        </button>
      )}
    </div>
  );
}