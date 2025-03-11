import { Router, Request, Response } from 'express';
import { getRooms, createRoom } from '../services/roomService';

const router = Router();

router.get('/', async (_req: Request, res: Response) => {
  try {
    const rooms = await getRooms();
    res.json(rooms);
  } catch {
    res.status(500).json({ error: 'Failed to fetch rooms' });
  }
});

router.post('/', async (req: Request, res: Response) => {
  const { name, description } = req.body as { name?: string; description?: string };
  if (!name?.trim()) {
    res.status(400).json({ error: 'Room name is required' });
    return;
  }
  try {
    const room = await createRoom(name.trim(), description?.trim());
    res.status(201).json(room);
  } catch (err: any) {
    if (err.code === '23505') {
      res.status(409).json({ error: 'Room name already exists' });
    } else {
      res.status(500).json({ error: 'Failed to create room' });
    }
  }
});

export default router;
