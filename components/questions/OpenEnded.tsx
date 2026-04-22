import { useState, useEffect } from 'react';

interface OpenEndedProps {
  value: string;
  onChange: (value: string) => void;
}

export default function OpenEnded({ value, onChange }: OpenEndedProps) {
  const [localValue, setLocalValue] = useState(value);

  // Sync local state with prop value (e.g. when loading from localStorage)
  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  // Debounce the onChange call
  useEffect(() => {
    const timer = setTimeout(() => {
      if (localValue !== value) {
        onChange(localValue);
      }
    }, 500); // 500ms debounce

    return () => clearTimeout(timer);
  }, [localValue, onChange, value]);

  return (
    <div className="w-full">
      <div className="relative group">
        <textarea
          value={localValue}
          onChange={(e) => setLocalValue(e.target.value)}
          placeholder="Type your suggestions or feedback here..."
          className={`
            w-full h-40 p-5 text-base md:text-lg font-semibold text-gray-900 border-4 rounded-2xl
            placeholder:text-gray-400 placeholder:font-medium
            focus:outline-none transition-all duration-300 resize-none
            ${localValue
              ? 'border-blue-500 bg-white shadow-xl'
              : 'border-gray-200 bg-white hover:border-gray-300'
            }
          `}
        />
      </div>
    </div>
  );
}
