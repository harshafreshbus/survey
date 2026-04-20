interface OpenEndedProps {
  value: string;
  onChange: (value: string) => void;
}

export default function OpenEnded({ value, onChange }: OpenEndedProps) {
  return (
    <div className="w-full">
      <div className="relative group">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Type your suggestions or feedback here..."
          className={`
            w-full h-40 p-5 text-base md:text-lg font-semibold text-gray-900 border-4 rounded-2xl
            placeholder:text-gray-400 placeholder:font-medium
            focus:outline-none transition-all duration-300 resize-none
            ${value
              ? 'border-blue-500 bg-white shadow-xl'
              : 'border-gray-200 bg-gray-50 hover:border-gray-300'
            }
          `}
        />
      </div>
    </div>
  );
}
