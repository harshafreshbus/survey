interface OpenEndedProps {
  value: string;
  onChange: (value: string) => void;
}

export default function OpenEnded({ value, onChange }: OpenEndedProps) {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="relative group">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Type your suggestions or feedback here..."
          className={`
            w-full h-32 p-4 text-base font-bold text-gray-900 border-4 rounded-2xl
            placeholder:text-gray-300 placeholder:font-black
            focus:outline-none transition-all duration-300
            ${value 
              ? 'border-blue-500 bg-white shadow-xl' 
              : 'border-gray-100 bg-gray-50/50 hover:border-gray-200'
            }
          `}
          style={{ resize: 'none' }}
        />
        <div className={`
          absolute bottom-5 right-6 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest
          transition-opacity duration-300
          ${value ? 'bg-blue-600 text-white opacity-100' : 'bg-gray-200 text-gray-400 opacity-0'}
        `}>
          Done
        </div>
      </div>
    </div>
  );
}
