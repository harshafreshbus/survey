interface LikertMatrixProps {
  items: string[];
  values: Record<string, number>;
  onChange: (values: Record<string, number>) => void;
}

export default function LikertMatrix({ items, values, onChange }: LikertMatrixProps) {
  const scales = [
    { value: 1, label: 'Strongly Disagree' },
    { value: 2, label: 'Disagree' },
    { value: 3, label: 'Neutral' },
    { value: 4, label: 'Agree' },
    { value: 5, label: 'Strongly Agree' },
  ];

  const handleRating = (item: string, scale: number) => {
    onChange({ ...values, [item]: scale });
  };

  return (
    <div className="w-full space-y-6">
      {items.map((item) => {
        const rating = values[item] || 0;
        return (
          <div key={item} className="space-y-3">
            <p className="text-gray-900 font-black text-base md:text-lg tracking-tight leading-tight">
              {item}
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              {scales.map((scale) => {
                const isSelected = rating === scale.value;
                return (
                  <button
                    key={scale.value}
                    onClick={() => handleRating(item, scale.value)}
                    className={`
                      flex-1 px-3 py-2 rounded-xl font-bold text-xs md:text-sm
                      transition-all duration-200 border-2
                      flex flex-col items-center gap-1
                      ${isSelected 
                        ? 'bg-blue-600 border-blue-600 text-white shadow-lg scale-105 z-10' 
                        : 'bg-white border-gray-100 text-gray-500 hover:border-blue-200 hover:bg-blue-50/30'
                      }
                    `}
                  >
                    <span className="text-xl md:text-2xl mb-1">{scale.value}</span>
                    <span className={`text-[10px] md:text-[11px] uppercase tracking-wider opacity-80 ${isSelected ? 'text-white' : 'text-gray-400'}`}>
                      {scale.label.split(' ').pop()}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
