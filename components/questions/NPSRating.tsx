import { useState } from 'react';

interface NPSRatingProps {
  value?: number;
  onChange: (value: number) => void;
}

const NPS_COLORS: Record<number, string> = {
  0: '#fee2e2', 1: '#fee2e2', 2: '#fee2e2', 3: '#fee2e2', 4: '#fee2e2', 5: '#fee2e2', 6: '#fee2e2',
  7: '#ffedd5', 8: '#ffedd5',
  9: '#dcfce7', 10: '#dcfce7',
};

const NPS_HOVER_COLORS: Record<number, string> = {
  0: '#ef4444', 1: '#ef4444', 2: '#ef4444', 3: '#ef4444', 4: '#ef4444', 5: '#ef4444', 6: '#ef4444',
  7: '#f97316', 8: '#f97316',
  9: '#10b981', 10: '#10b981',
};

const NPS_TEXT_COLORS: Record<number, string> = {
  0: '#b91c1c', 1: '#b91c1c', 2: '#b91c1c', 3: '#b91c1c', 4: '#b91c1c', 5: '#b91c1c', 6: '#b91c1c',
  7: '#c2410c', 8: '#c2410c',
  9: '#15803d', 10: '#15803d',
};

const getWedgePath = (cx: number, cy: number, rOut: number, rIn: number, startDeg: number, endDeg: number) => {
  const start = (startDeg * Math.PI) / 180;
  const end = (endDeg * Math.PI) / 180;

  const R = (n: number) => Number(n.toFixed(4));

  const x1 = R(cx + rOut * Math.cos(start));
  const y1 = R(cy + rOut * Math.sin(start));
  const x2 = R(cx + rOut * Math.cos(end));
  const y2 = R(cy + rOut * Math.sin(end));
  const x3 = R(cx + rIn * Math.cos(end));
  const y3 = R(cy + rIn * Math.sin(end));
  const x4 = R(cx + rIn * Math.cos(start));
  const y4 = R(cy + rIn * Math.sin(start));

  return `M ${x1} ${y1} A ${rOut} ${rOut} 0 0 1 ${x2} ${y2} L ${x3} ${y3} A ${rIn} ${rIn} 0 0 0 ${x4} ${y4} Z`;
};

export default function NPSRating({ value, onChange }: NPSRatingProps) {
  const [hoveredNum, setHoveredNum] = useState<number | null>(null);
  const numbers = Array.from({ length: 11 }, (_, i) => i);

  const centerX = 200;
  const centerY = 200;
  const rOut = 180;
  const rIn = 125;
  const gap = 8; // Degrees of gap between segments

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-lg mx-auto">
      <div className="relative w-full aspect-square max-h-[400px]">
        <svg
          viewBox="0 0 400 400"
          className="w-full h-full overflow-visible"
        >
          {numbers.map((num) => {
            // 11 buttons symmetrically around the bottom gap
            // Gap is at 90 deg (bottom)
            // Total span 330 deg (30 deg gap)
            // Start at 90 + 15 = 105 deg
            const angleStart = 105 + num * 30;
            
            const startDeg = angleStart + gap / 2;
            const endDeg = angleStart + 30 - gap / 2;

            const isHovered = hoveredNum === num;
            const isSelected = value === num;
            const active = isHovered || isSelected;

            const pathData = getWedgePath(centerX, centerY, rOut - 6, rIn + 6, startDeg, endDeg);

            // Center for text
            const textAngle = (angleStart + 15) * Math.PI / 180;
            const textR = (rOut + rIn) / 2;
            const tx = Number((centerX + textR * Math.cos(textAngle)).toFixed(4));
            const ty = Number((centerY + textR * Math.sin(textAngle)).toFixed(4));

            const color = active ? NPS_HOVER_COLORS[num] : NPS_COLORS[num];

            return (
              <g key={num} className="cursor-pointer">
                <path
                  d={pathData}
                  fill={color}
                  stroke={color}
                  strokeWidth="12"
                  strokeLinejoin="round"
                  onClick={() => onChange(num)}
                  onMouseEnter={() => setHoveredNum(num)}
                  onMouseLeave={() => setHoveredNum(null)}
                  className="transition-all duration-200 hover:brightness-105"
                />
                <text
                  x={tx}
                  y={ty}
                  dy=".35em"
                  textAnchor="middle"
                  fill={active ? "#ffffff" : NPS_TEXT_COLORS[num]}
                  className="select-none pointer-events-none font-black text-2xl"
                  style={{ transition: 'fill 0.2s' }}
                >
                  {num}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex justify-between w-full max-w-[340px] mt-2 px-4 translate-y-[-10px]">
        <div className="flex flex-col items-center gap-1 group">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
            stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
            className="group-hover:scale-110 transition-transform">
            <path d="M10 15v4a3 3 0 003 3l4-9V2H5.72a2 2 0 00-2 1.7L2 13a2 2 0 002 2.3H10z"/>
          </svg>
          <span className="text-gray-900 font-bold text-xs">Not Likely</span>
        </div>
        <div className="flex flex-col items-center gap-1 group">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
            stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
            className="group-hover:scale-110 transition-transform">
            <path d="M14 9V5a3 3 0 00-3-3l-4 9v11h11.28a2 2 0 002-1.7l1.38-9a2 2 0 00-2-2.3H14z"/>
          </svg>
          <span className="text-gray-900 font-bold text-xs">Highly Likely</span>
        </div>
      </div>
    </div>
  );
}