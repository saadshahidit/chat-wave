import { useEffect, useState } from 'react';
import { Room } from '@/types';
import http from '@/lib/http';
import Input from '@/components/Input';
import Button from '@/components/Button';

interface Props {
  username: string;
  onJoinRoom: (room: Room) => void;
  onLogout: () => void;
}

export default function RoomList({ username, onJoinRoom, onLogout }: Props) {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [newName, setNewName] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    http.get<Room[]>('/rooms').then(({ data }) => {
      setRooms(data);
      setLoading(false);
    });
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const { data } = await http.post<Room>('/rooms', {
      name: newName.trim(),
      description: newDesc.trim() || undefined,
    });
    setRooms((prev) => [...prev, data]);
    setNewName('');
    setNewDesc('');
    setShowForm(false);
  };

  return (
    <div className="flex flex-col flex-1 bg-slate-50">

      {/* Top nav */}
      <div className="bg-white border-b border-slate-200 px-6 py-3.5 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-lg">🌊</span>
          <span className="font-bold text-slate-800 text-sm">ChatWave</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
            {username[0].toUpperCase()}
          </div>
          <span className="text-sm text-slate-600 hidden sm:block">{username}</span>
          <Button variant="ghost" size="sm" onClick={onLogout}>Log out</Button>
        </div>
      </div>

      {/* Content */}
      <div className="w-full max-w-lg mx-auto px-6 py-8 flex flex-col flex-1 overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-base font-bold text-slate-800">Rooms</h2>
            <p className="text-slate-400 text-xs mt-0.5">Join a room or create your own</p>
          </div>
          <Button onClick={() => setShowForm((v) => !v)}>+ New Room</Button>
        </div>

        {showForm && (
          <form onSubmit={handleCreate} className="flex flex-col gap-2 mb-6 p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
            <Input
              bg="slate"
              placeholder="Room name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              maxLength={64}
              autoFocus
            />
            <Input
              bg="slate"
              placeholder="Description (optional)"
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              maxLength={255}
            />
            <div className="flex gap-2 pt-1">
              <Button type="submit" disabled={!newName.trim()}>Create</Button>
              <Button type="button" variant="secondary" onClick={() => setShowForm(false)}>Cancel</Button>
            </div>
          </form>
        )}

        {loading ? (
          <p className="text-slate-400 text-sm">Loading rooms...</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {rooms.map((room) => (
              <li key={room.id}>
                <button
                  onClick={() => onJoinRoom(room)}
                  className="w-full text-left px-4 py-3.5 bg-white rounded-xl border border-slate-200 hover:border-indigo-400 hover:shadow-sm transition cursor-pointer group"
                >
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-slate-800 text-sm"># {room.name}</p>
                    <span className="text-indigo-400 text-xs opacity-0 group-hover:opacity-100 transition">Join →</span>
                  </div>
                  {room.description && (
                    <p className="text-slate-400 text-xs mt-1">{room.description}</p>
                  )}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

    </div>
  );
}
