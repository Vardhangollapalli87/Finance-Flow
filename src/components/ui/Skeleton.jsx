export const Skeleton = ({ className = '' }) => (
  <div className={`skeleton ${className}`} />
)

export const SkeletonCard = () => (
  <div className="card p-5 space-y-4">
    <div className="flex items-start justify-between">
      <Skeleton className="w-11 h-11 rounded-xl" />
      <Skeleton className="w-14 h-5 rounded-full" />
    </div>
    <div className="space-y-2">
      <Skeleton className="w-20 h-3" />
      <Skeleton className="w-32 h-7" />
      <Skeleton className="w-24 h-3" />
    </div>
  </div>
)

export const SkeletonRow = () => (
  <div className="flex items-center gap-4 px-4 py-3 border-b border-gray-50 dark:border-gray-800/50">
    <Skeleton className="w-20 h-4" />
    <Skeleton className="flex-1 h-4" />
    <Skeleton className="w-24 h-4 hidden md:block" />
    <Skeleton className="w-16 h-5 rounded-full hidden sm:block" />
    <Skeleton className="w-20 h-4 ml-auto" />
  </div>
)

export default Skeleton
