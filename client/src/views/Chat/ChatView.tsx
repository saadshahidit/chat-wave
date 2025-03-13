
import { useEffect, useState } from 'react';
import { Room } from '@/types';
import { useRoom } from '@/hooks/useRoom';
import MessageList from './components/MessageList';
import MessageInput from './components/MessageInput';
import OnlineUsers from './components/OnlineUsers';
import Button from '@/components/Button';

interface Props {
  room: Room;
  username: string;
  onLeave: () => void;
  onLogout: () => void;
}

export default function ChatRoom({ room, username, onLeave, onLogout }: Props) {
  const { messages, onlineUsers, joinRoom, leaveRoom, sendMessage } = useRoom(room.id);
  const [showUsers, setShowUsers] = useState(false);

  useEffect(() => {
    joinRoom(room.id, username);
    return () => {
      leaveRoom(room.id, username);
    };
  }, [room.id, username, joinRoom, leaveRoom]);

  const handleLeave = () => {
    leaveRoom(room.id, username);
    onLeave();
  };

  return (
    <div className="flex flex-1 overflow-hidden">
      <div className="flex flex-col flex-1 overflow-hidden">

        {/* Header */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-200 bg-white shrink-0">
          <Button variant="ghost" size="sm" onClick={handleLeave} className="shrink-0">
            <span className="text-base">←</span><span className="hidden sm:inline"> Rooms</span>
          </Button>
          <div className="w-px h-4 bg-slate-200 shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="font-bold text-slate-800 text-sm truncate"># {room.name}</p>
            {room.description && (
              <p className="text-slate-400 text-xs truncate hidden sm:block">{room.description}</p>
            )}
          </div>

          {/* Online users button — mobile only */}
          <button
            onClick={() => setShowUsers(true)}
            className="md:hidden flex items-center gap-1.5 text-xs text-slate-500 hover:text-indigo-600 px-2 py-1 rounded-lg hover:bg-slate-100 transition cursor-pointer border-none bg-transparent shrink-0"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
            {onlineUsers.length} online
          </button>

          <div className="flex items-center gap-2 shrink-0">
            <div className="w-7 h-7 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xs font-bold">
              {username[0].toUpperCase()}
            </div>
            <span className="text-sm text-slate-600 hidden sm:block">{username}</span>
            <Button variant="ghost" size="sm" onClick={onLogout}>Log out</Button>
          </div>
        </div>

        <MessageList messages={messages} currentUser={username} />
        <MessageInput onSend={(body) => sendMessage(username, body)} />
      </div>

      <OnlineUsers
        users={onlineUsers}
        currentUser={username}
        isOpen={showUsers}
        onClose={() => setShowUsers(false)}
      />
    </div>
  );
}
