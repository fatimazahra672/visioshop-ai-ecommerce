import React from 'react';

const SkeletonCard = () => {
  return (
    <div className="bg-card rounded-2xl overflow-hidden border border-border shadow-sm">

      <div className="aspect-square w-full bg-muted animate-pulse" />

      <div className="p-4 space-y-3">

        <div className="h-4 w-16 bg-muted rounded animate-pulse" />

        <div className="h-4 w-full bg-muted rounded animate-pulse" />
        <div className="h-4 w-3/4 bg-muted rounded animate-pulse" />

        <div className="flex items-center gap-1">
          <div className="h-3 w-20 bg-muted rounded animate-pulse" />
        </div>

        <div className="h-6 w-24 bg-muted rounded animate-pulse" />
      </div>
    </div>
  );
};

export default SkeletonCard;