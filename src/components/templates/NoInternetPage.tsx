import React from "react";
import { MyButton } from "components";

function NoInternetPage() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-slate-50 flex items-center justify-center px-4 py-8">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-28 -left-20 h-72 w-72 rounded-full bg-sky-200/40 blur-3xl" />
        <div className="absolute -bottom-20 -right-16 h-72 w-72 rounded-full bg-blue-300/40 blur-3xl" />
      </div>

      <div className="relative w-full max-w-lg rounded-3xl border border-slate-200 bg-white/90 p-8 sm:p-10 shadow-xl shadow-slate-200/70 backdrop-blur text-center">
        <div className="mx-auto mb-6 flex h-32 w-32 items-center justify-center rounded-3xl bg-gradient-to-br from-sky-100 via-blue-100 to-indigo-100">
          <svg viewBox="0 0 120 120" className="h-24 w-24" fill="none" aria-hidden="true">
            <circle
              cx="60"
              cy="60"
              r="48"
              stroke="#2563EB"
              strokeWidth="5"
              strokeDasharray="8 10"
            />
            <path
              d="M36 75C41 67 49 62 60 62C71 62 79 67 84 75"
              stroke="#1D4ED8"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M46 57C50 52 55 50 60 50C65 50 70 52 74 57"
              stroke="#3B82F6"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <circle cx="60" cy="84" r="5" fill="#1E3A8A" />
            <line
              x1="28"
              y1="28"
              x2="92"
              y2="92"
              stroke="#EF4444"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-700">
          Offline mode
        </p>
        <h1 className="mt-3 text-3xl font-bold text-slate-900">No internet connection</h1>
        <p className="mt-3 text-slate-600 leading-relaxed">
          Hyre needs an active connection to load your latest data. Reconnect to the internet and
          try again.
        </p>

        <div className="mt-7">
          <MyButton name={"Try again"} color={"blue"} onClick={() => window.location.reload()} />
        </div>
      </div>
    </div>
  );
}

export default NoInternetPage;
