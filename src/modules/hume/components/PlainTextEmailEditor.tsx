import React from "react";
import { Card, Input } from "antd";
import { MyButton } from "components";

export type PreviewDevice = "desktop" | "mobile";

type PlainTextEmailEditorProps = {
  value: string;
  onChange: (val: string) => void;
  device: PreviewDevice;
  onDeviceChange: (device: PreviewDevice) => void;
  maxLength: number;
};

function PlainTextEmailEditor({
  value,
  onChange,
  device,
  onDeviceChange,
  maxLength,
}: PlainTextEmailEditorProps) {
  const count = Math.min(value?.length || 0, maxLength);
  return (
    <Card className="rounded-2xl">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div>
          <div className="text-base font-semibold text-gray-800">Plain Text Editor</div>
          <div className="text-xs text-gray-400">
            Write plain text email and preview on desktop or mobile
          </div>
        </div>
        <div className="flex items-center gap-2">
          <MyButton
            name="Desktop"
            variant={device === "desktop" ? "solid" : "outlined"}
            onClick={() => onDeviceChange("desktop")}
          />
          <MyButton
            name="Mobile"
            variant={device === "mobile" ? "solid" : "outlined"}
            onClick={() => onDeviceChange("mobile")}
          />
        </div>
      </div>
      <div className="grid lg:grid-cols-2 grid-cols-1 gap-4">
        <div className="flex flex-col gap-1">
          <Input.TextArea
            rows={18}
            placeholder="Enter email content (plain text only)..."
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
          <div
            className={
              device === "desktop"
                ? "w-full h-[520px] max-w-[720px] bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden"
                : "w-[360px] h-[520px] bg-gray-50 border border-gray-200 rounded-3xl shadow-inner overflow-hidden"
            }
          >
            <div className="bg-gray-200 h-10 flex items-center justify-center text-xs text-gray-600">
              {device === "desktop" ? "Desktop Preview" : "Mobile Preview"}
            </div>
            <div className="p-4 text-sm text-gray-800 whitespace-pre-wrap overflow-y-auto h-[calc(100%-40px)]">
              {value ? value : "Your email preview will appear here."}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

export default PlainTextEmailEditor;
