export function StatsPanel({ completedBlocks, totalMinutes, progress }) {
  return (
          <div className="mt-10 rounded overflow-hidden shadow-lg p-8">
    <div className="flex flex-col gap-4">
        <div>
        <div className="mb-1 flex items-center justify-between text-xs font-medium text-gray-600">
          <span>Progress</span>
          <span className="text-brand">{progress}%</span>
        </div>
        <div className="relative h-2 w-full overflow-hidden rounded-full bg-gray-200">
          <div
            className="h-full rounded-full bg-brand transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-xl bg-gray-50 p-3 text-center">
          <p className="text-lg font-semibold text-gray-900">{completedBlocks}</p>
          <p className="text-xs text-gray-500">Blocks</p>
        </div>
        <div className="rounded-xl bg-gray-50 p-3 text-center">
          <p className="text-lg font-semibold text-gray-900">{totalMinutes}</p>
          <p className="text-xs text-gray-500">Minutes</p>
        </div>
        <div className="rounded-xl bg-gray-50 p-3 text-center">
          <p className="text-lg font-semibold text-brand">{progress}%</p>
          <p className="text-xs text-gray-500">Progress</p>
        </div>
      </div>
    </div>
    </div>
  );
}