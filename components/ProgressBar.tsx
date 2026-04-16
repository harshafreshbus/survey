interface ProgressBarProps {
  progress: number;
  current: number;
  total: number;
}

export default function ProgressBar({ progress, current, total }: ProgressBarProps) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-xs text-gray-600 mb-2">
        <span className="font-medium">Question {current} of {total}</span>
        <span className="font-medium">{Math.round(progress)}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden shadow-sm">
        <div
          className="bg-gradient-to-r from-blue-600 to-blue-700 h-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
