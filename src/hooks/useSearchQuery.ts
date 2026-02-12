import { set } from "dot-object";
import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";

export const useSearchQuery = (key: string = "search") => {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchParam = searchParams.get(key) || "";

  const setSearch = useCallback(
    (value: string) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          if (!value) {
            next.delete(key);
          } else {
            next.set(key, value);
          }
          if (next.toString() === prev.toString()) {
            return prev;
          }
          return next;
        },
        { replace: true }
      );
    },
    [key, setSearchParams]
  );

  return { searchParam, setSearch };
};
