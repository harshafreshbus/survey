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
          className="bg-blue-600 h-full rounded-full"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
