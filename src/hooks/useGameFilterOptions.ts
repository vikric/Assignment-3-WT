import { useEffect, useState } from "react";
import { fetchFilterOptions, type FilterOptions } from "../services/filterOptionsService";

type UseGameFilterOptionsResult = {
  genres: string[];
  platforms: string[];
  publishers: string[];
  isLoading: boolean;
  errorMessage: string;
};

/**
 * Loads filter option values for genre, platform and publisher.
 *
 * @returns Filter option lists together with loading and error state.
 */
export function useGameFilterOptions(): UseGameFilterOptionsResult {
  const [options, setOptions] = useState<FilterOptions>({
    genres: ["All Genres"],
    platforms: ["All Platforms"],
    publishers: ["All Publishers"],
  });
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string>("");

  useEffect(() => {
    let isMounted = true;

    /**
     * Loads filter option values from the API.
     *
     * @returns Promise that resolves when loading completes.
     */
    async function loadFilterOptions(): Promise<void> {
      try {
        setIsLoading(true);
        setErrorMessage("");

        const result = await fetchFilterOptions();

        if (!isMounted) {
          return;
        }

        setOptions(result);
      } catch (error) {
        console.error("Error with loading filter options:", error);

        if (isMounted) {
          setErrorMessage("Could not fetch filter options from API.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    void loadFilterOptions();

    return () => {
      isMounted = false;
    };
  }, []);

  return {
    genres: options.genres,
    platforms: options.platforms,
    publishers: options.publishers,
    isLoading,
    errorMessage,
  };
}
