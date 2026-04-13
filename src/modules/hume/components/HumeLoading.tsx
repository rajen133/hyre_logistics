import React from "react";

type HumeLoadingProps = {
  message?: string;
  rows?: number;
};

function HumeLoading({ message = "Loading HUME data...", rows = 5 }: HumeLoadingProps) {
  return (
    <div className="flex flex-col gap-5 px-4 py-8">
      <div className="flex items-center gap-3">
        <div className="relative h-10 w-10 rounded-lg border border-gray-200 bg-white">
          <div className="absolute left-2 top-2 h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <div className="absolute right-2 top-2 h-2 w-2 rounded-full bg-gray-300 animate-pulse [animation-delay:120ms]" />
          <div className="absolute bottom-2 left-2 h-2 w-2 rounded-full bg-gray-300 animate-pulse [animation-delay:240ms]" />
          <div className="absolute bottom-2 right-2 h-2 w-2 rounded-full bg-emerald-500 animate-pulse [animation-delay:360ms]" />
        </div>
        <div>
          <div className="text-sm font-semibold text-gray-800">{message}</div>
          <div className="text-xs text-gray-400">Preparing sender and campaign records</div>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {Array.from({ length: rows }).map((_, index) => (
          <div
            key={index}
            className="grid grid-cols-[80px_minmax(0,1fr)_120px] gap-3 rounded-lg border border-gray-100 bg-white p-3"
          >
            <div className="h-3 rounded bg-gray-100 animate-pulse" />
            <div className="h-3 rounded bg-gray-100 animate-pulse [animation-delay:120ms]" />
            <div className="h-3 rounded bg-gray-100 animate-pulse [animation-delay:240ms]" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default HumeLoading;
