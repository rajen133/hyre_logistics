import React from "react";
import { Skeleton } from "antd";
import { LocationIcon } from "components";

function CouponDestinationSelectorSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl bg-white">
      <div className="flex items-center gap-4 bg-[#4B5563] px-4 py-4">
        <div className="flex min-w-[140px] items-center gap-2 text-white">
          <LocationIcon className="ml-3" />
          <span className="text-sm font-medium">Source Country</span>
        </div>
        <div className="flex-1 rounded-md bg-white p-3">
          <Skeleton.Input active block size="small" />
        </div>
      </div>

      <div className="space-y-4 px-4 py-4">
        <div className="flex justify-end">
          <Skeleton.Input active size="small" className="!w-[180px]" />
        </div>

        {[1, 2, 3].map((item) => (
          <div key={item} className="rounded-lg border border-gray-100 px-4 py-3">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <Skeleton.Button active size="small" shape="circle" />
                <Skeleton.Input active size="small" className="!w-[180px]" />
              </div>
              <Skeleton.Input active size="small" className="!w-[70px]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CouponDestinationSelectorSkeleton;
