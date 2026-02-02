export default function CardLoadingSkelton() {
  return (
    <div className="max-w-6xl mx-auto bg-white rounded-xl shadow p-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* IMAGE SKELETON */}
        <div className="md:col-span-1">
          <div className="w-full h-[420px] bg-gray-300 rounded-lg animate-pulse"></div>
        </div>

        {/* INFO SKELETON */}
        <div className="md:col-span-2 flex flex-col gap-4">
          <div className="h-10 bg-gray-300 rounded animate-pulse"></div>
          <div className="h-6 bg-gray-300 rounded w-1/3 animate-pulse"></div>

          <div className="flex flex-wrap gap-3 mb-4">
            <div className="h-8 bg-gray-300 rounded-full w-24 animate-pulse"></div>
            <div className="h-8 bg-gray-300 rounded-full w-20 animate-pulse"></div>
            <div className="h-8 bg-gray-300 rounded-full w-24 animate-pulse"></div>
          </div>

          <div className="space-y-2">
            <div className="h-4 bg-gray-300 rounded animate-pulse"></div>
            <div className="h-4 bg-gray-300 rounded animate-pulse"></div>
            <div className="h-4 bg-gray-300 rounded w-2/3 animate-pulse"></div>
          </div>

          <div className="mt-auto flex gap-4">
            <div className="h-10 bg-gray-300 rounded px-6 animate-pulse flex-1"></div>
            <div className="h-10 bg-gray-300 rounded px-6 animate-pulse flex-1"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
