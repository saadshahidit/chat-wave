// roomId -> Set of usernames
const roomUsers = new Map<number, Set<string>>();

// socketId -> { username, roomId }
const socketMeta = new Map<string, { username: string; roomId: number }>();

export function addUserToRoom(roomId: number, username: string) {
  if (!roomUsers.has(roomId)) roomUsers.set(roomId, new Set());
  roomUsers.get(roomId)!.add(username);
}

export function removeUserFromRoom(roomId: number, username: string) {
  roomUsers.get(roomId)?.delete(username);
}

export function getRoomUsers(roomId: number): string[] {
  return [...(roomUsers.get(roomId) ?? [])];
}

export function setSocketMeta(socketId: string, username: string, roomId: number) {
  socketMeta.set(socketId, { username, roomId });
}

export function getSocketMeta(socketId: string) {
  return socketMeta.get(socketId);
}

export function deleteSocketMeta(socketId: string) {
  socketMeta.delete(socketId);
}
