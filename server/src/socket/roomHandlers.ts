import { Server, Socket } from 'socket.io';
import {
  addUserToRoom,
  removeUserFromRoom,
  getRoomUsers,
  setSocketMeta,
  getSocketMeta,
  deleteSocketMeta,
} from './store';

export function registerRoomHandlers(io: Server, socket: Socket) {
  socket.on('join_room', ({ roomId, username }: { roomId: number; username: string }) => {
    socket.join(String(roomId));
    addUserToRoom(roomId, username);
    setSocketMeta(socket.id, username, roomId);

    const onlineUsers = getRoomUsers(roomId);
    socket.emit('room_joined', { roomId, onlineUsers });
    socket.to(String(roomId)).emit('user_joined', { username, onlineUsers });
  });

  socket.on('leave_room', ({ roomId, username }: { roomId: number; username: string }) => {
    leaveRoom(io, socket, roomId, username);
    deleteSocketMeta(socket.id);
  });

  socket.on('disconnect', () => {
    const meta = getSocketMeta(socket.id);
    if (meta) {
      leaveRoom(io, socket, meta.roomId, meta.username);
      deleteSocketMeta(socket.id);
    }
  });
}

function leaveRoom(io: Server, socket: Socket, roomId: number, username: string) {
  socket.leave(String(roomId));
  removeUserFromRoom(roomId, username);
  io.to(String(roomId)).emit('user_left', { username, onlineUsers: getRoomUsers(roomId) });
}
