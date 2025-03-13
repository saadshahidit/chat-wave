interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
  bg?: 'white' | 'slate';
}

export default function Input({ bg = 'white', className = '', ...props }: Props) {
  const bgClass = bg === 'slate' ? 'bg-slate-50' : 'bg-white';
  return (
    <input
      {...props}
      className={`w-full px-4 py-2.5 rounded-xl border border-slate-200 ${bgClass} text-slate-800 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 placeholder:text-slate-400 transition ${className}`}
    />
  );
}
