import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

interface useSearchQueryProps {
  paramKey: string;
  onSearchChange?: (value: string) => void;
}

export const useSearchQuery = ({ paramKey, onSearchChange }: useSearchQueryProps) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramValue = searchParams.get(paramKey) || "";

  const [searchValue, setSearchValue] = useState(paramValue);

  // Sync input when URL changes
  useEffect(() => {
    setSearchValue(paramValue);
    onSearchChange?.(paramValue);
  }, [paramValue]);

  const updateSearch = (value: string) => {
    setSearchValue(value);

    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);

        if (!value) {
          next.delete(paramKey);
        } else {
          next.set(paramKey, value);
        }

        return next;
      },
      { replace: true }
    );
  };

  return {
    searchValue,
    setSearchValue,
    updateSearch,
  };
};
