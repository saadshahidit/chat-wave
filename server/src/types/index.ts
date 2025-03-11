export interface Room {
  id: number;
  name: string;
  description: string | null;
  created_at: string;
}

export interface Message {
  id: number;
  room_id: number;
  username: string;
  body: string;
  created_at: string;
}
