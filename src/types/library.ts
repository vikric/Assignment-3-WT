export type Library = {
  id: number;
  user_id: number;
  game_id: number;
  game_name: string;
  status: "backlog" | "playing" | "completed" | "dropped";
  rating: number | null;
  year: number;
  platform: string;
  genre: string;
  publisher: string;
  created_at: string;
};