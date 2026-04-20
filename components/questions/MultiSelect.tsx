interface MultiSelectProps {
  items: string[];
  values: string[];
  onChange: (values: string[]) => void;
  onNext?: () => void;
}

export default function MultiSelect({ items, values, onChange, onNext }: MultiSelectProps) {
  const handleToggle = (item: string) => {
    if (values.includes(item)) {
      onChange(values.filter((v) => v !== item));
    } else {
      onChange([...values, item]);
    }
  };

  return (
    <div className="space-y-4 w-full max-w-2xl mx-auto">
      {items.map((item) => {
        const isSelected = values.includes(item);
        return (
          <label
            key={item}
            className={`
              flex items-center gap-5 p-5 rounded-2xl border-4 cursor-pointer
              transition-all duration-300 hover:scale-[1.02]
              ${isSelected
                ? 'bg-blue-50 border-blue-500 shadow-lg scale-[1.02]'
                : 'bg-white border-gray-200 hover:border-blue-300 hover:bg-blue-50/20'
              }
            `}
          >
            <div className="relative flex-shrink-0">
              <input
                type="checkbox"
                checked={isSelected}
                onChange={() => handleToggle(item)}
                className="sr-only"
              />
              <div className={`
                w-8 h-8 rounded-lg border-3 flex items-center justify-center transition-all duration-200
                ${isSelected ? 'bg-blue-500 border-blue-500' : 'bg-white border-gray-300'}
              `}>
                {isSelected && (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </div>
            </div>
            <span className={`subtitle ${isSelected ? 'opacity-100' : 'opacity-90'}`}>
              {item}
            </span>
          </label>
        );
      })}
      <div className="flex justify-center mt-8">
        <button 
          onClick={(e) => {
            if (values.length > 0 && onNext) {
              onNext();
            }
          }}
          disabled={values.length === 0}
          className={`
            px-12 py-3 rounded-full text-lg font-extrabold transition-all duration-300
            ${values.length > 0
              ? 'bg-blue-600 text-white shadow-lg hover:bg-blue-700 hover:scale-110 active:scale-95'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed opacity-60'
            }
          `}
        >
          Next
        </button>
      </div>
    </div>
  );
}
