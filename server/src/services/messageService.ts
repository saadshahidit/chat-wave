import pool from '../db/pool';
import { Message } from '../types';

export async function getMessages(roomId: number, limit = 50): Promise<Message[]> {
  const { rows } = await pool.query<Message>(
    `SELECT * FROM (
      SELECT * FROM messages WHERE room_id = $1 ORDER BY created_at DESC LIMIT $2
    ) sub ORDER BY created_at ASC`,
    [roomId, limit]
  );
  return rows;
}

export async function saveMessage(roomId: number, username: string, body: string): Promise<Message> {
  const { rows } = await pool.query<Message>(
    'INSERT INTO messages (room_id, username, body) VALUES ($1, $2, $3) RETURNING *',
    [roomId, username, body]
  );
  return rows[0];
}
