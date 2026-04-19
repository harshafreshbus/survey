interface ProgressBarProps {
  progress: number;
  current: number;
  total: number;
}

export default function ProgressBar({ progress, current, total }: ProgressBarProps) {
  return (
    <div className="space-y-3 pt-4">
      <div className="flex justify-between text-sm md:text-base text-gray-700 font-semibold mb-3">
        <span>Page {current} of {total}</span>
        <span>{Math.round(progress)}%</span>
      </div>
      <div className="w-full bg-gray-300 rounded-full h-4 overflow-hidden shadow-md">
        <div
          className="bg-gradient-to-r from-blue-600 to-blue-700 h-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
