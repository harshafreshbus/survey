import { useState } from 'react';

interface StarMatrixProps {
  items: string[];
  values: Record<string, number>;
  onChange: (values: Record<string, number>) => void;
}

const StarIcon = ({ filled, onClick, onMouseEnter, onMouseLeave }: {
  filled: boolean;
  onClick: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}) => (
  <button
    onClick={onClick}
    onMouseEnter={onMouseEnter}
    onMouseLeave={onMouseLeave}
    className="focus:outline-none transition-transform hover:scale-125 duration-200"
  >
    <svg
      width="44"
      height="44"
      viewBox="0 0 24 24"
      fill={filled ? "#facc15" : "none"}
      stroke={filled ? "#facc15" : "#d1d5db"}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="transition-colors duration-200"
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  </button>
);

export default function StarMatrix({ items, values, onChange }: StarMatrixProps) {
  const [hovered, setHovered] = useState<Record<string, number>>({});

  const handleRating = (item: string, rating: number) => {
    onChange({ ...values, [item]: rating });
  };

  return (
    <div className="w-full space-y-5">
      {items.map((item) => {
        const rating = values[item] || 0;
        const hoverRating = hovered[item] || 0;

        return (
          <div key={item} className="flex flex-col md:flex-row md:items-center justify-between gap-3 py-3 px-3 border-b border-gray-100 last:border-0 hover:bg-gray-50/70 rounded-lg transition-colors">
            <span className="text-gray-800 font-bold text-base md:text-lg tracking-tight">{item}</span>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <StarIcon
                  key={star}
                  filled={ (hoverRating || rating) >= star }
                  onClick={() => handleRating(item, star)}
                  onMouseEnter={() => setHovered({ ...hovered, [item]: star })}
                  onMouseLeave={() => setHovered({ ...hovered, [item]: 0 })}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
