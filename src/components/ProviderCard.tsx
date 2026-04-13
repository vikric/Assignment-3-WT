type ProviderCardProps = {
  title: string;
  isLinked: boolean;
  isWorking: boolean;
  onLink: () => Promise<void>;
  onUnlink: () => Promise<void>;
};

/**
 * Kort för att visa och hantera en auth-provider.
 *
 * Parametrar:
 * - title: provider-namn
 * - isLinked: om providern är länkad
 * - isWorking: om just denna providers knapp arbetar
 * - onLink: funktion för länkning
 * - onUnlink: funktion för borttagning
 *
 * Returvärde:
 * - React-komponent
 */
export default function ProviderCard({
  title,
  isLinked,
  isWorking,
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
          disabled={isWorking}
          className="rounded-xl border border-white/20 bg-white/10 px-4 py-2 font-semibold text-white transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isWorking ? "Arbetar..." : `Unlink ${title}`}
        </button>
      ) : (
        <button
          type="button"
          onClick={onLink}
          disabled={isWorking}
          className="rounded-xl border border-white/20 bg-white/10 px-4 py-2 font-semibold text-white transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isWorking ? "Arbetar..." : `Link ${title}`}
        </button>
      )}
    </div>
  );
}