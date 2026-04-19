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
          <div key={item} className="space-y-4">
            <p className="text-gray-900 font-bold text-lg md:text-xl tracking-tight leading-tight">
              {item}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              {scales.map((scale) => {
                const isSelected = rating === scale.value;
                return (
                  <button
                    key={scale.value}
                    onClick={() => handleRating(item, scale.value)}
                    className={`
                      flex-1 px-4 py-4 rounded-2xl font-bold text-sm md:text-base
                      transition-all duration-300 border-2
                      flex flex-col items-center gap-2
                      hover:scale-105
                      ${isSelected
                        ? 'bg-blue-600 border-blue-600 text-white shadow-xl scale-110 z-10'
                        : 'bg-white border-gray-400 text-gray-700 hover:border-blue-400 hover:bg-blue-50'
                      }
                    `}
                  >
                    {withEmojis && <span className="text-3xl md:text-4xl">{scale.emoji}</span>}
                    <span className="text-xs md:text-sm uppercase tracking-wider font-semibold">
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
