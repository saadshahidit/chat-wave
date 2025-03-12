import { Server, Socket } from 'socket.io';
import { saveMessage } from '../services/messageService';

export function registerMessageHandlers(io: Server, socket: Socket) {
  socket.on('send_message', async ({ roomId, username, body }: { roomId: number; username: string; body: string }) => {
    if (!body?.trim()) return;
    try {
      const message = await saveMessage(roomId, username, body.trim());
      io.to(String(roomId)).emit('new_message', message);
    } catch {
      socket.emit('error', { message: 'Failed to send message' });
    }
  });
}
