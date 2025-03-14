
import { useState, useEffect } from 'react';
import { socket, connectSocket } from '@/lib/socket';
import { storage } from '@/lib/storage';
import { Room } from '@/types';
import JoinView from './Join';
import RoomsView from './Rooms';
import ChatView from './Chat';

type Screen = 'join' | 'rooms' | 'chat';

export default function ChatApp() {
  const [username, setUsername] = useState(() => storage.getUsername() ?? '');
  const [screen, setScreen] = useState<Screen>(() => storage.getToken() ? 'rooms' : 'join');
  const [activeRoom, setActiveRoom] = useState<Room | null>(null);

  useEffect(() => {
    const token = storage.getToken();
    if (token) connectSocket(token);
  }, []);

  const handleJoin = (name: string, token: string) => {
    storage.setUsername(name);
    storage.setToken(token);
    setUsername(name);
    connectSocket(token);
    setScreen('rooms');
  };

  const handleJoinRoom = (room: Room) => {
    setActiveRoom(room);
    setScreen('chat');
  };

  const handleLeaveRoom = () => {
    setActiveRoom(null);
    setScreen('rooms');
  };

  const handleLogout = () => {
    storage.clear();
    socket?.disconnect();
    setUsername('');
    setActiveRoom(null);
    setScreen('join');
  };

  return (
    <div className="flex h-full">
      {screen === 'join' && <JoinView onJoin={handleJoin} />}
      {screen === 'rooms' && <RoomsView username={username} onJoinRoom={handleJoinRoom} onLogout={handleLogout} />}
      {screen === 'chat' && activeRoom && (
        <ChatView room={activeRoom} username={username} onLeave={handleLeaveRoom} onLogout={handleLogout} />
      )}
    </div>
  );
}
