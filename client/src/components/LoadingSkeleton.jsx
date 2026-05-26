const LoadingSkeleton = ({ type = 'card', count = 4 }) => {
  if (type === 'subject-cards') {
    return (
      <div className="grid grid-cols-2 gap-4">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="skeleton h-40 rounded-3xl" />
        ))}
      </div>
    );
  }

  if (type === 'level-map') {
    return (
      <div className="flex flex-col items-center gap-6">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="skeleton w-20 h-20 rounded-full" />
        ))}
      </div>
    );
  }

  if (type === 'leaderboard') {
    return (
      <div className="space-y-3">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="flex items-center gap-3">
            <div className="skeleton w-10 h-10 rounded-full flex-shrink-0" />
            <div className="flex-1 space-y-2">
              <div className="skeleton h-4 rounded-full w-3/4" />
              <div className="skeleton h-3 rounded-full w-1/2" />
            </div>
            <div className="skeleton h-6 w-16 rounded-full" />
          </div>
        ))}
      </div>
    );
  }

  if (type === 'profile') {
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="skeleton w-16 h-16 rounded-full" />
          <div className="flex-1 space-y-2">
            <div className="skeleton h-6 rounded-full w-1/2" />
            <div className="skeleton h-4 rounded-full w-1/3" />
          </div>
        </div>
        <div className="skeleton h-16 rounded-2xl" />
        <div className="skeleton h-24 rounded-2xl" />
      </div>
    );
  }

  if (type === 'question') {
    return (
      <div className="space-y-4">
        <div className="skeleton h-24 rounded-2xl" />
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="skeleton h-16 rounded-2xl" />
        ))}
      </div>
    );
  }

  // Default card skeleton
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="skeleton h-24 rounded-2xl" />
      ))}
    </div>
  );
};

export default LoadingSkeleton;
