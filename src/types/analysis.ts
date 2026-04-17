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

export type SalesByGenrePoint = {
  genre: string;
  totalGlobalSales: number;
  gameCount: number;
};

export type SalesByYearResponse = {
  data: SalesByYearPoint[];
};

export type SalesByGenreResponse = {
  data: SalesByGenrePoint[];
  meta: {
    selectedYear: number;
  };
};