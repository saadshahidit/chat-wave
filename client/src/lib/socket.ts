import { io } from 'socket.io-client';
import { SERVER_URL } from '@/config';

export const socket = io(SERVER_URL, { autoConnect: false });

export function connectSocket(token: string) {
  socket.auth = { token };
  socket.connect();
}
