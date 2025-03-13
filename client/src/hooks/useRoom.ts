
import { useState, useCallback } from 'react';
import { Message } from '@/types';
import { socket } from '@/lib/socket';
import { useSocket } from './useSocket';
import http from '@/lib/http';

export function useRoom(roomId: number | null) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [onlineUsers, setOnlineUsers] = useState<string[]>([]);

  const handleRoomJoined = useCallback(({ onlineUsers }: { onlineUsers: string[] }) => {
    setOnlineUsers(onlineUsers);
  }, []);

  const handleUserJoined = useCallback(({ onlineUsers }: { onlineUsers: string[] }) => {
    setOnlineUsers(onlineUsers);
  }, []);

  const handleUserLeft = useCallback(({ onlineUsers }: { onlineUsers: string[] }) => {
    setOnlineUsers(onlineUsers);
  }, []);

  const handleNewMessage = useCallback((message: Message) => {
    setMessages((prev) => [...prev, message]);
  }, []);

  useSocket('room_joined', handleRoomJoined);
  useSocket('user_joined', handleUserJoined);
  useSocket('user_left', handleUserLeft);
  useSocket('new_message', handleNewMessage);

  const joinRoom = useCallback(async (id: number, username: string) => {
    const { data } = await http.get<Message[]>(`/rooms/${id}/messages`);
    setMessages(data);
    socket?.emit('join_room', { roomId: id, username });
  }, []);

  const leaveRoom = useCallback((id: number, username: string) => {
    socket?.emit('leave_room', { roomId: id, username });
    setMessages([]);
    setOnlineUsers([]);
  }, []);

  const sendMessage = useCallback(
    (username: string, body: string) => {
      if (!roomId) return;
      socket?.emit('send_message', { roomId, username, body });
    },
    [roomId]
  );

  return { messages, onlineUsers, joinRoom, leaveRoom, sendMessage };
}
