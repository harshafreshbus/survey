interface ProgressBarProps {
  progress: number;
  current: number;
  total: number;
}

export default function ProgressBar({ progress, current, total }: ProgressBarProps) {
  return (
    <div className="pt-2">
      <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
        <div
          className="bg-blue-600 h-full transition-all duration-700 ease-in-out rounded-full shadow-[0_0_8px_rgba(37,99,235,0.4)]"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
