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

  const copyWithFallback = async (text: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fall back to execCommand for mobile webviews and older browsers.
      }
    }

    if (typeof document === "undefined") return false;

    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.setAttribute("readonly", "");
    textArea.style.position = "fixed";
    textArea.style.opacity = "0";
    textArea.style.pointerEvents = "none";
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();

    let copiedText = false;

    try {
      copiedText = document.execCommand("copy");
    } finally {
      document.body.removeChild(textArea);
    }

    return copiedText;
  };

  const copyValue = async () => {
    if (!effectiveCopyValue) return;
    const didCopy = await copyWithFallback(effectiveCopyValue);
    if (didCopy) setCopied(true);
  };

  return (
    <div
      className={
        "group relative flex min-w-0 flex-col gap-1 rounded-xl border border-ash-100 bg-ash-50/40 p-3"
      }
    >
      <span className={"text-[11px] font-medium uppercase tracking-wide text-ash-500"}>
        {label}
      </span>
      <div className={"min-w-0 break-words text-sm font-medium text-gray-800"}>{value}</div>
      {isCopyable && (
        <button
          type={"button"}
          onClick={() => void copyValue()}
          title={copied ? "Copied" : "Copy"}
          className={
            "absolute right-2 top-2 rounded-md p-1 text-xs text-ash-400 opacity-100 transition-all duration-200 ease-out hover:bg-ash-100 sm:opacity-0 sm:group-hover:opacity-100"
          }
        >
          {copied ? (
            <CheckOutlined className={"scale-110 text-green-600 transition-all duration-200"} />
          ) : (
            <CopyOutlined className={"transition-all duration-200"} />
          )}
        </button>
      )}
    </div>
  );
}

export default OrderDetailItem;
