interface LikertMatrixProps {
  items: string[];
  values: Record<string, number>;
  onChange: (values: Record<string, number>) => void;
  withEmojis?: boolean;
}

export default function LikertMatrix({ items, values, onChange, withEmojis = true }: LikertMatrixProps) {
  const scales = (withEmojis ? [
    { value: 1, label: 'Strongly Disagree', emoji: '😠' },
    { value: 2, label: 'Disagree', emoji: '😕' },
    { value: 3, label: 'Neutral', emoji: '😐' },
    { value: 4, label: 'Agree', emoji: '🙂' },
    { value: 5, label: 'Strongly Agree', emoji: '😍' },
  ] : [
    { value: 1, label: 'Strongly Disagree' },
    { value: 2, label: 'Disagree' },
    { value: 3, label: 'Neutral' },
    { value: 4, label: 'Agree' },
    { value: 5, label: 'Strongly Agree' },
  ]) as Array<{ value: number; label: string; emoji?: string }>;

  const handleRating = (item: string, scale: number) => {
    onChange({ ...values, [item]: scale });
  };

  return (
    <div className="w-full space-y-8">
      {items.map((item) => {
        const rating = values[item] || 0;
        return (
          <div key={item} className="flex flex-col gap-4 p-3 rounded-xl hover:bg-gray-50/50 transition-colors">
            <p className="subtitle text-center md:text-left">
              {item}
            </p>
            <div className="flex gap-1.5 md:gap-2 justify-center flex-nowrap">
              {scales.map((scale) => {
                const isSelected = rating === scale.value;
                return (
                  <button
                    key={scale.value}
                    onClick={() => handleRating(item, scale.value)}
                    className={`
                      w-[72px] h-[85px] md:w-20 md:h-24 rounded-xl font-bold
                      transition-all duration-300 border-2
                      flex flex-col items-center justify-center gap-1
                      hover:scale-105 active:scale-95
                      ${isSelected
                        ? 'bg-blue-600 border-blue-600 text-white shadow-md z-10'
                        : 'bg-white border-gray-200 text-gray-700 hover:border-blue-400 hover:bg-blue-50'
                      }
                    `}
                    title={scale.label}
                  >
                    {withEmojis && (
                      <>
                        <span className="text-2xl md:text-3xl">{scale.emoji}</span>
                        <span className={`text-[9px] md:text-[10px] font-bold leading-tight text-center px-1 uppercase tracking-tighter ${isSelected ? 'text-blue-100' : 'text-gray-400'}`}>
                          {scale.label}
                        </span>
                      </>
                    )}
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
