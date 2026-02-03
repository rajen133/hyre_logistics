import React from "react";
import { Card, Input } from "antd";

type SmsComposerProps = {
  value: string;
  onChange: (val: string) => void;
  maxLength: number;
};

function SmsComposer({ value, onChange, maxLength }: SmsComposerProps) {
  const count = Math.min(value?.length || 0, maxLength);
  return (
    <Card className="rounded-2xl">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div>
          <div className="text-base font-semibold text-gray-800">SMS Composer</div>
          <div className="text-xs text-gray-400">
            Write plain text and preview it on a mobile view
          </div>
        </div>
      </div>
      <div className="grid lg:grid-cols-2 grid-cols-1 gap-4">
        <div className="flex flex-col gap-1">
          <Input.TextArea
            rows={16}
            placeholder="Enter SMS content (plain text only)..."
            value={value}
            maxLength={maxLength}
            onChange={(event) => onChange(event.target.value)}
            style={{ height: 520, resize: "none" }}
          />
          <div className="text-right text-xs text-gray-400">
            {count}/{maxLength}
          </div>
        </div>
        <div className="flex items-center justify-center">
          <div className="w-[360px] h-[520px] bg-gray-50 border border-gray-200 rounded-3xl shadow-inner overflow-hidden flex flex-col">
            <div className="bg-gray-200 h-10 flex items-center justify-center text-xs text-gray-600">
              Mobile Preview
            </div>
            <div className="p-4 text-sm text-gray-800 whitespace-pre-wrap overflow-y-auto flex-1">
              {value ? value : "Your SMS preview will appear here."}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

export default SmsComposer;
