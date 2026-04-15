const API_BASE_URL = import.meta.env.VITE_API_URL;

type NamedApiItem = {
  id: number;
  name: string;
};

type PaginatedNamedResponse = {
  data: NamedApiItem[];
};

export type FilterOptions = {
  genres: string[];
  platforms: string[];
  publishers: string[];
};

/**
 * Fetches a paginated named resource from the API and extracts the `name` values.
 *
 * @param endpoint - Resource endpoint, for example "genres".
 * @returns A sorted list of resource names.
 * @throws Error when the request fails.
 */
async function fetchNamesFromEndpoint(endpoint: string): Promise<string[]> {
  const url = new URL(`${API_BASE_URL}/${endpoint}`);

  url.searchParams.set("page", "1");
  url.searchParams.set("limit", "600");

  const response = await fetch(url.toString(), {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Could not fetch ${endpoint}. Status: ${response.status}`);
  }

  const result: PaginatedNamedResponse = await response.json();
  if (endpoint === "publishers") {
    console.log(result);
  }
  return result.data.map((item) => item.name).sort((firstName, secondName) => firstName.localeCompare(secondName));
}

/**
 * Fetches all filter option values needed by the dashboard.
 *
 * @returns Genre, platform and publisher names.
 */
export async function fetchFilterOptions(): Promise<FilterOptions> {
  const [genres, platforms, publishers] = await Promise.all([
    fetchNamesFromEndpoint("genres"),
    fetchNamesFromEndpoint("platforms"),
    fetchNamesFromEndpoint("publishers"),
  ]);

  return {
    genres: ["All Genres", ...genres],
    platforms: ["All Platforms", ...platforms],
    publishers: ["All Publishers", ...publishers],
  };
}
