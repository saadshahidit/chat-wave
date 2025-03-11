import { Router, Request, Response } from 'express';
import { getMessages } from '../services/messageService';
import { roomExists } from '../services/roomService';

const router = Router({ mergeParams: true });

router.get('/', async (req: Request, res: Response) => {
  const roomId = Number(req.params.id);
  if (isNaN(roomId)) {
    res.status(400).json({ error: 'Invalid room ID' });
    return;
  }
  try {
    const exists = await roomExists(roomId);
    if (!exists) {
      res.status(404).json({ error: 'Room not found' });
      return;
    }
    const messages = await getMessages(roomId);
    res.json(messages);
  } catch {
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

export default router;
