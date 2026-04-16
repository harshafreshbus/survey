interface BooleanQuestionProps {
  value?: string;
  onChange: (value: string) => void;
}

export default function BooleanQuestion({ value, onChange }: BooleanQuestionProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md mx-auto">
      <button
        onClick={() => onChange('yes')}
        className={`
          flex-1 flex flex-col items-center gap-2 px-6 py-4 rounded-2xl font-black text-lg md:text-xl
          transition-all duration-300 border-4
          ${value === 'yes'
            ? 'bg-emerald-50 border-emerald-500 text-emerald-700 shadow-xl scale-105'
            : 'bg-white border-gray-100 text-gray-400 hover:border-emerald-200 hover:bg-emerald-50/20'
          }
        `}
      >
        <div className={`
          w-12 h-12 rounded-full flex items-center justify-center
          ${value === 'yes' ? 'bg-emerald-500 text-white' : 'bg-gray-50 text-gray-300'}
        `}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        Yes
      </button>
      
      <button
        onClick={() => onChange('no')}
        className={`
          flex-1 flex flex-col items-center gap-2 px-6 py-4 rounded-2xl font-black text-lg md:text-xl
          transition-all duration-300 border-4
          ${value === 'no'
            ? 'bg-rose-50 border-rose-500 text-rose-700 shadow-xl scale-105'
            : 'bg-white border-gray-100 text-gray-400 hover:border-rose-200 hover:bg-rose-50/20'
          }
        `}
      >
        <div className={`
          w-12 h-12 rounded-full flex items-center justify-center
          ${value === 'no' ? 'bg-rose-500 text-white' : 'bg-gray-50 text-gray-300'}
        `}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </div>
        No
      </button>
    </div>
  );
}
