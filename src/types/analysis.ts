export type AnalysisFilters = {
  genre?: string;
  platform?: string;
  publisher?: string;
};

export type SalesByYearPoint = {
  year: number;
  totalGlobalSales: number;
  gameCount: number;
};

export type SalesByYearResponse = {
  data: SalesByYearPoint[];
};

export type SalesByGenrePoint = {
  genre: string;
  totalGlobalSales: number;
  gameCount: number;
};

export type SalesByGenreResponse = {
  data: SalesByGenrePoint[];
  meta: {
    selectedYear: number;
  };
};

export type TopGameByGlobalSales = {
  id: number;
  name: string;
  year: number | null;
  platform: string;
  genre: string;
  publisher: string;
  globalSales: number;
};

export type TopGamesByGlobalSalesResponse = {
  data: TopGameByGlobalSales[];
};

export type TopGameByUserRating = {
  id: number;
  name: string;
  year: number | null;
  platform: string;
  genre: string;
  publisher: string;
  averageRating: number;
  ratingCount: number;
};

export type TopGamesByUserRatingResponse = {
  data: TopGameByUserRating[];
};
