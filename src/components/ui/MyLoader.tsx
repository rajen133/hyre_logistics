import React, { useEffect, useMemo, useState } from "react";
import { LoadingAnimation } from "components";

let loaderSequence = 0;
let activeLoaderId: number | null = null;
const loaderListeners = new Set<() => void>();

const notifyLoaderListeners = () => {
  loaderListeners.forEach((listener) => listener());
};

const claimLoader = (id: number) => {
  if (activeLoaderId === null) {
    activeLoaderId = id;
    notifyLoaderListeners();
  }
};

const releaseLoader = (id: number) => {
  if (activeLoaderId === id) {
    activeLoaderId = null;
    notifyLoaderListeners();
  }
};

function MyLoader() {
  const loaderId = useMemo(() => {
    loaderSequence += 1;
    return loaderSequence;
  }, []);
  const [, setVersion] = useState(0);

  useEffect(() => {
    const listener = () => {
      setVersion((value) => value + 1);
    };
    loaderListeners.add(listener);
    claimLoader(loaderId);
    return () => {
      loaderListeners.delete(listener);
      releaseLoader(loaderId);
    };
  }, [loaderId]);

  useEffect(() => {
    if (activeLoaderId === null) {
      claimLoader(loaderId);
    }
  });

  if (activeLoaderId !== loaderId) return null;

  return (
    <div
      className={
        "fixed top-0 flex items-center justify-center h-screen w-screen bg-black/40 z-[99999]"
      }
    >
      <div className={"flex items-center flex-col gap-1"}>
        <div className={"loader"}></div>
        <span className={"text-gray-100 text-[12px]"}>Please wait...</span>
      </div>
    </div>
  );
}

export default MyLoader;
