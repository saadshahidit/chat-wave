import pool from '../db/pool';
import { Room } from '../types';

export async function getRooms(): Promise<Room[]> {
  const { rows } = await pool.query<Room>('SELECT * FROM rooms ORDER BY created_at ASC');
  return rows;
}

export async function createRoom(name: string, description?: string): Promise<Room> {
  const { rows } = await pool.query<Room>(
    'INSERT INTO rooms (name, description) VALUES ($1, $2) RETURNING *',
    [name, description ?? null]
  );
  return rows[0];
}

export async function roomExists(id: number): Promise<boolean> {
  const { rows } = await pool.query('SELECT id FROM rooms WHERE id = $1', [id]);
  return rows.length > 0;
}
