import React, { useEffect, useState } from "react";
import { CheckOutlined, CopyOutlined } from "@ant-design/icons";

type OrderDetailItemProps = {
  label: string;
  value: React.ReactNode;
  copyStringValue?: boolean;
  copyableValue?: string;
};

function OrderDetailItem({
  label,
  value,
  copyStringValue = true,
  copyableValue,
}: OrderDetailItemProps) {
  const [copied, setCopied] = useState(false);
  const effectiveCopyValue =
    typeof copyableValue === "string" ? copyableValue : typeof value === "string" ? value : null;
  const isCopyable = copyStringValue && typeof effectiveCopyValue === "string";

  useEffect(() => {
    if (!copied) return;
    const timeout = setTimeout(() => setCopied(false), 1100);
    return () => clearTimeout(timeout);
  }, [copied]);

  const copyValue = () => {
    if (!effectiveCopyValue) return;
    void navigator.clipboard.writeText(effectiveCopyValue);
    setCopied(true);
  };

  return (
    <div
      className={
        "group relative flex flex-col gap-1 rounded-xl border border-ash-100 bg-ash-50/40 p-3"
      }
    >
      <span className={"text-[11px] font-medium uppercase tracking-wide text-ash-500"}>
        {label}
      </span>
      <div className={"text-sm font-medium text-gray-800"}>{value}</div>
      {isCopyable && (
        <button
          type={"button"}
          onClick={copyValue}
          title={copied ? "Copied" : "Copy"}
          className={
            "absolute right-2 top-2 rounded-md p-1 text-xs transition-all duration-200 ease-out hover:bg-ash-100"
          }
        >
          {copied ? (
            <CheckOutlined className={"scale-110 text-green-600 transition-all duration-200"} />
          ) : (
            <CopyOutlined
              className={
                "text-ash-400 opacity-0 transition-all duration-200 group-hover:opacity-100"
              }
            />
          )}
        </button>
      )}
    </div>
  );
}

export default OrderDetailItem;
