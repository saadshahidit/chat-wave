interface Props {
  users: string[];
  currentUser: string;
  isOpen?: boolean;
  onClose?: () => void;
}

export default function OnlineUsers({ users, currentUser, isOpen = false, onClose }: Props) {
  const list = (
    <>
      <div className="px-4 py-4 border-b border-slate-100 flex items-center justify-between shrink-0">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
          Online
          <span className="bg-indigo-50 text-indigo-600 text-xs font-semibold px-1.5 py-0.5 rounded-full">
            {users.length}
          </span>
        </p>
        {onClose && (
          <button
            onClick={onClose}
            className="md:hidden text-slate-400 hover:text-slate-600 text-lg leading-none cursor-pointer border-none bg-transparent"
          >
            ✕
          </button>
        )}
      </div>
      <ul className="flex flex-col gap-0.5 p-3 overflow-y-auto">
        {users.map((u) => (
          <li
            key={u}
            className={`flex items-center gap-2.5 px-2 py-2 rounded-lg text-sm ${
              u === currentUser ? 'bg-indigo-50' : 'hover:bg-slate-50'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-green-400 shrink-0" />
            <span className={`truncate ${u === currentUser ? 'text-indigo-700 font-semibold' : 'text-slate-700'}`}>
              {u}
            </span>
            {u === currentUser && (
              <span className="text-slate-400 text-xs font-normal ml-auto shrink-0">you</span>
            )}
          </li>
        ))}
      </ul>
    </>
  );

  return (
    <>
      {/* Mobile drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-black/30" onClick={onClose} />
          <aside className="absolute right-0 top-0 h-full w-64 bg-white flex flex-col shadow-xl">
            {list}
          </aside>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="hidden md:flex w-52 shrink-0 border-l border-slate-200 bg-white flex-col overflow-hidden">
        {list}
      </aside>
    </>
  );
}
