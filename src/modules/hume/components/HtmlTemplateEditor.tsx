import React from "react";
import { Card } from "antd";
import TemplateEditor from "./TemplateEditor";

type HtmlTemplateEditorProps = {
  value: string;
  onChange: (val: string) => void;
};

function HtmlTemplateEditor({ value, onChange }: HtmlTemplateEditorProps) {
  return (
    <Card className="rounded-2xl">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div>
          <div className="text-base font-semibold text-gray-800">Template Editor</div>
          <div className="text-xs text-gray-400">Build and preview responsive email layouts</div>
        </div>
      </div>
      <div className="rounded-2xl border border-gray-200 overflow-hidden">
        <TemplateEditor value={value} onChange={onChange} height={640} />
      </div>
    </Card>
  );
}

export default HtmlTemplateEditor;
