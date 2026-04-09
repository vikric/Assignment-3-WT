/* export type Game = {
  id: string;
  title: string;
  genre: string;
  platform: string;
  publisher: string;
  year: number;
}; */
export type Game = {
  id: number;
  name: string;
  platform: string;
  platform_id: number;
  year: number;
  genre: string;
  genre_id: number;
  publisher: string;
  publisher_id: number;
  na_sales: number;
  eu_sales: number;
  jp_sales: number;
  other_sales: number;
  global_sales: number;
};
