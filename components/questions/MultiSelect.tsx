interface MultiSelectProps {
  items: string[];
  values: string[];
  onChange: (values: string[]) => void;
}

export default function MultiSelect({ items, values, onChange }: MultiSelectProps) {
  const handleToggle = (item: string) => {
    if (values.includes(item)) {
      onChange(values.filter((v) => v !== item));
    } else {
      onChange([...values, item]);
    }
  };

  return (
    <div className="space-y-2 w-full max-w-xl mx-auto">
      {items.map((item) => {
        const isSelected = values.includes(item);
        return (
          <label
            key={item}
            className={`
              flex items-center gap-4 p-3 px-4 rounded-xl border-4 cursor-pointer 
              transition-all duration-300
              ${isSelected 
                ? 'bg-blue-50 border-blue-500 shadow-lg scale-[1.02]' 
                : 'bg-white border-gray-100 hover:border-blue-200 hover:bg-blue-50/10'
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
                w-7 h-7 rounded-lg border-2 flex items-center justify-center transition-all duration-200
                ${isSelected ? 'bg-blue-500 border-blue-500' : 'bg-white border-gray-300'}
              `}>
                {isSelected && (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </div>
            </div>
            <span className={`text-lg transition-colors font-black tracking-tight ${isSelected ? 'text-blue-900' : 'text-gray-500'}`}>
              {item}
            </span>
          </label>
        );
      })}
    </div>
  );
}
