import React, { useEffect, useState } from "react";
import { MyButton } from "components";
import { AppIconType } from "interfaces";

interface IInfiniteScroll {
  children: React.ReactNode;
  totalDocs: number;
  totalLength: number;
  fetchHandler: () => Promise<void>;
  isLoading?: boolean;
}
function InfiniteScroll({
  children,
  fetchHandler,
  totalLength,
  totalDocs,
  isLoading = false,
}: IInfiniteScroll) {
  const [disabled, setDisabled] = useState(false);
  const hasNext = totalLength < totalDocs;
  useEffect(() => {
    setDisabled(false);
  }, [totalLength, totalDocs]);
  return (
    <>
      {children}
      {hasNext && (
        <div className={"flex justify-center pt-5"}>
          <MyButton
            className={"rounded-full"}
            variant={"outlined"}
            color={"default"}
            disabled={disabled || isLoading}
            loading={isLoading}
            iconType={AppIconType.ADD}
            onClick={async () => {
              setDisabled(true);
              await fetchHandler();
            }}
          />
        </div>
      )}
    </>
  );
}

export default InfiniteScroll;
