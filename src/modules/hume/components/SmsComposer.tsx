import React from "react";
import { Card, Input } from "antd";

type SmsComposerProps = {
  value: string;
  onChange: (val: string) => void;
};

function SmsComposer({ value, onChange }: SmsComposerProps) {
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
        <Input.TextArea
          rows={16}
          placeholder="Enter SMS content (plain text only)..."
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
        <div className="flex items-center justify-center">
          <div className="w-[360px] h-[640px] bg-gray-50 border border-gray-200 rounded-3xl shadow-inner overflow-hidden flex flex-col">
            <div className="bg-gray-200 h-10 flex items-center justify-center text-xs text-gray-600">
              Mobile Preview
            </div>
            <div className="p-4 text-sm text-gray-800 whitespace-pre-wrap overflow-y-auto">
              {value ? value : "Your SMS preview will appear here."}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

export default SmsComposer;
