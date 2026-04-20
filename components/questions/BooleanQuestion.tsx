interface BooleanQuestionProps {
  value?: string;
  onChange: (value: string) => void;
}

export default function BooleanQuestion({ value, onChange }: BooleanQuestionProps) {
  return (
    <div className="flex gap-4 w-full justify-center py-2">
      <button
        onClick={() => onChange('yes')}
        className={`
          w-20 h-24 md:w-24 md:h-28 rounded-xl font-bold
          transition-all duration-300 border-2
          flex flex-col items-center justify-center gap-2
          hover:scale-110 active:scale-95
          ${value === 'yes'
            ? 'bg-blue-600 border-blue-600 text-white shadow-lg scale-110 z-10'
            : 'bg-white border-gray-200 text-gray-700 hover:border-blue-400 hover:bg-blue-50'
          }
        `}
      >
        <div className={`
          w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center
          ${value === 'yes' ? 'bg-white/20 text-white' : 'bg-green-50 text-green-600'}
        `}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <span className={`text-[10px] md:text-[11px] font-bold uppercase tracking-widest ${value === 'yes' ? 'text-blue-100' : 'text-gray-400'}`}>
          Yes
        </span>
      </button>
      
      <button
        onClick={() => onChange('no')}
        className={`
          w-20 h-24 md:w-24 md:h-28 rounded-xl font-bold
          transition-all duration-300 border-2
          flex flex-col items-center justify-center gap-2
          hover:scale-110 active:scale-95
          ${value === 'no'
            ? 'bg-blue-600 border-blue-600 text-white shadow-lg scale-110 z-10'
            : 'bg-white border-gray-200 text-gray-700 hover:border-blue-400 hover:bg-blue-50'
          }
        `}
      >
        <div className={`
          w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center
          ${value === 'no' ? 'bg-white/20 text-white' : 'bg-red-50 text-red-600'}
        `}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </div>
        <span className={`text-[10px] md:text-[11px] font-bold uppercase tracking-widest ${value === 'no' ? 'text-blue-100' : 'text-gray-400'}`}>
          No
        </span>
      </button>
    </div>
  );
}
