import React, { Suspense, lazy } from "react";
import { Card } from "antd";

const TemplateEditor = lazy(() => import("./TemplateEditor"));

type HtmlTemplateEditorProps = {
  value: string;
  onChange: (val: string) => void;
  height?: number;
};

function HtmlTemplateEditor({ value, onChange, height = 640 }: HtmlTemplateEditorProps) {
  return (
    <Card className="rounded-2xl">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div>
          <div className="text-base font-semibold text-gray-800">Template Editor</div>
          <div className="text-xs text-gray-400">Build and preview responsive email layouts</div>
        </div>
      </div>
      <div
        className="rounded-2xl border border-gray-200 overflow-hidden"
        style={{ height: height }}
      >
        <Suspense
          fallback={
            <div className="h-full flex items-center justify-center bg-gray-50 text-sm text-gray-500">
              Loading editor...
            </div>
          }
        >
          <TemplateEditor value={value} onChange={onChange} height={height} />
        </Suspense>
      </div>
    </Card>
  );
}

export default HtmlTemplateEditor;
