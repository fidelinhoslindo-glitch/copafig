import React from 'react';

export const ProductCardSkeleton = () => (
  <div className="bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-800 overflow-hidden animate-pulse">
    {/* Image area */}
    <div className="aspect-[4/3] bg-gray-200 dark:bg-gray-800" />
    {/* Content */}
    <div className="p-4 space-y-3">
      <div className="flex justify-between">
        <div className="h-3 bg-gray-200 dark:bg-gray-800 rounded w-16" />
        <div className="h-3 bg-gray-200 dark:bg-gray-800 rounded w-8" />
      </div>
      <div className="h-5 bg-gray-200 dark:bg-gray-800 rounded w-3/4" />
      <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-full" />
      <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-2/3" />
      <div className="flex justify-between items-center pt-2 border-t border-gray-100 dark:border-gray-800">
        <div className="h-6 bg-gray-200 dark:bg-gray-800 rounded w-20" />
        <div className="h-9 bg-gray-200 dark:bg-gray-800 rounded w-20" />
      </div>
    </div>
  </div>
);

export const ProductGridSkeleton = ({ count = 8 }: { count?: number }) => (
  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
    {Array.from({ length: count }).map((_, i) => (
      <ProductCardSkeleton key={i} />
    ))}
  </div>
);
