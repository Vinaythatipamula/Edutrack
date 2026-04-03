export default function SkeletonCard({ count = 1 }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="card animate-pulse">
          <div className="flex items-center justify-between mb-4">
            <div className="h-4 bg-gray-200 rounded-full w-1/3" />
            <div className="w-10 h-10 bg-gray-200 rounded-xl" />
          </div>
          <div className="h-8 bg-gray-200 rounded-full w-1/2 mb-2" />
          <div className="h-3 bg-gray-200 rounded-full w-2/3" />
        </div>
      ))}
    </>
  );
}

export function SkeletonTable({ rows = 5 }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex gap-4 animate-pulse">
          <div className="h-4 bg-gray-200 rounded-full w-1/6" />
          <div className="h-4 bg-gray-200 rounded-full w-1/4" />
          <div className="h-4 bg-gray-200 rounded-full w-1/5" />
          <div className="h-4 bg-gray-200 rounded-full w-1/5" />
          <div className="h-4 bg-gray-200 rounded-full w-1/6" />
        </div>
      ))}
    </div>
  );
}
