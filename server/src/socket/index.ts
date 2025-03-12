import { Server, Socket } from 'socket.io';
import { registerRoomHandlers } from './roomHandlers';
import { registerMessageHandlers } from './messageHandlers';

export function registerHandlers(io: Server, socket: Socket) {
  registerRoomHandlers(io, socket);
  registerMessageHandlers(io, socket);
}
