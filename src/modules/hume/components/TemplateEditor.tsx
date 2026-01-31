import React, { useEffect, useMemo, useRef, useState } from "react";
import grapesjs from "grapesjs";
import presetNewsletter from "grapesjs-preset-newsletter";
import grapesjsMjml from "grapesjs-mjml";
import "grapesjs/dist/css/grapes.min.css";

interface TemplateEditorProps {
  value: string;
  onChange: (html: string) => void;
  height?: number;
}

const DEFAULT_HEIGHT = 640;

const TemplateEditor: React.FC<TemplateEditorProps> = ({ value, onChange, height }) => {
  const canvasRef = useRef<HTMLDivElement | null>(null);
  const blocksRef = useRef<HTMLDivElement | null>(null);
  const previewRef = useRef<HTMLIFrameElement | null>(null);
  const editorRef = useRef<ReturnType<typeof grapesjs.init> | null>(null);
  const isSettingValueRef = useRef(false);
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");

  const editorHeight = height || DEFAULT_HEIGHT;

  const normalizedValue = useMemo(() => value || "", [value]);

  useEffect(() => {
    if (!canvasRef.current || editorRef.current) return;

    const editor = grapesjs.init({
      container: canvasRef.current,
      height: `${editorHeight}px`,
      fromElement: false,
      storageManager: false,
      selectorManager: { componentFirst: true },
      styleManager: { clearProperties: true },
      panels: { defaults: [] },
      blockManager: {
        appendTo: blocksRef.current || undefined,
      },
      plugins: [presetNewsletter, grapesjsMjml],
      pluginsOpts: {
        [presetNewsletter]: {
          modalLabelImport: "Paste HTML",
          modalLabelExport: "Export HTML",
          codeViewerTheme: "material",
        },
        [grapesjsMjml]: {},
      },
      deviceManager: {
        devices: [
          { id: "desktop", name: "Desktop", width: "720px" },
          { id: "mobile", name: "Mobile", width: "375px", widthMedia: "375px" },
        ],
      },
    });

    editorRef.current = editor;

    editor.Commands.add("open-import-html", {
      run: () => {
        const modal = editor.Modal;
        const id = "gjs-import-html";
        const content = document.createElement("div");
        content.innerHTML = `
          <div style="display:flex;flex-direction:column;gap:12px;">
            <div style="font-weight:600;">Paste HTML or MJML</div>
            <textarea id="${id}" style="width:100%;min-height:220px;padding:10px;border:1px solid #e5e7eb;border-radius:8px;"></textarea>
            <div style="display:flex;gap:8px;justify-content:flex-end;">
              <button data-action="cancel" style="padding:8px 12px;border:1px solid #e5e7eb;border-radius:8px;background:#fff;">Cancel</button>
              <button data-action="import" style="padding:8px 12px;border-radius:8px;background:#111827;color:#fff;">Import</button>
            </div>
          </div>
        `;
        modal.setTitle("Import Template");
        modal.setContent(content);
        modal.open();
        const textarea = content.querySelector(`#${id}`) as HTMLTextAreaElement | null;
        const cancelBtn = content.querySelector(
          '[data-action="cancel"]'
        ) as HTMLButtonElement | null;
        const importBtn = content.querySelector(
          '[data-action="import"]'
        ) as HTMLButtonElement | null;
        cancelBtn?.addEventListener("click", () => modal.close());
        importBtn?.addEventListener("click", () => {
          const nextValue = textarea?.value?.trim() || "";
          if (!nextValue) return;
          isSettingValueRef.current = true;
          if (nextValue.startsWith("<mjml")) {
            editor.setComponents(nextValue);
          } else if (nextValue.includes("<html") || nextValue.includes("<!doctype")) {
            const parser = new DOMParser();
            const doc = parser.parseFromString(nextValue, "text/html");
            const bodyHtml = doc.body?.innerHTML || nextValue;
            const styleHtml = Array.from(doc.querySelectorAll("style"))
              .map((node) => node.textContent || "")
              .join("\n");
            editor.setComponents(bodyHtml);
            if (styleHtml) {
              editor.setStyle(styleHtml);
            }
          } else {
            editor.setComponents(nextValue);
          }
          isSettingValueRef.current = false;
          modal.close();
        });
      },
    });

    editor.Commands.add("open-code-editor", {
      run: () => {
        const html = editor.getHtml();
        const css = editor.getCss();
        const composed = `<!doctype html><html><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /><style>${css}</style></head><body>${html}</body></html>`;
        const modal = editor.Modal;
        const content = document.createElement("div");
        content.innerHTML = `
          <div style="display:flex;flex-direction:column;gap:12px;">
            <div style="font-weight:600;">HTML Output</div>
            <textarea style="width:100%;min-height:260px;padding:10px;border:1px solid #e5e7eb;border-radius:8px;">${composed.replace(
              /</g,
              "&lt;"
            )}</textarea>
          </div>
        `;
        modal.setTitle("HTML Output");
        modal.setContent(content);
        modal.open();
      },
    });

    editor.on("update", () => {
      if (isSettingValueRef.current) return;
      const html = editor.getHtml();
      const css = editor.getCss();
      const composed = `<!doctype html><html><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /><style>${css}</style></head><body>${html}</body></html>`;
      onChange(composed);
      if (previewRef.current) {
        previewRef.current.srcdoc = composed;
      }
    });

    return () => {
      editor.destroy();
      editorRef.current = null;
    };
  }, [editorHeight, onChange]);

  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;
    editor.setDevice(device === "mobile" ? "Mobile" : "Desktop");
    isSettingValueRef.current = true;
    const trimmed = normalizedValue.trim();
    if (trimmed.startsWith("<mjml")) {
      editor.setComponents(trimmed);
    } else if (trimmed.includes("<html") || trimmed.includes("<!doctype")) {
      const parser = new DOMParser();
      const doc = parser.parseFromString(trimmed, "text/html");
      const bodyHtml = doc.body?.innerHTML || trimmed;
      const styleHtml = Array.from(doc.querySelectorAll("style"))
        .map((node) => node.textContent || "")
        .join("\n");
      editor.setComponents(bodyHtml);
      if (styleHtml) {
        editor.setStyle(styleHtml);
      }
    } else {
      editor.setComponents(trimmed);
    }
    isSettingValueRef.current = false;
    if (previewRef.current && trimmed) {
      previewRef.current.srcdoc = trimmed;
    }
  }, [normalizedValue]);

  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;
    editor.setDevice(device === "mobile" ? "Mobile" : "Desktop");
  }, [device]);

  return (
    <div className="grid lg:grid-cols-[260px_1fr_360px] grid-cols-1 gap-4">
      <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white">
        <div className="px-4 py-3 border-b border-gray-200 text-sm font-semibold text-gray-700">
          Blocks
        </div>
        <div ref={blocksRef} className="h-[640px] overflow-auto p-3 bg-gray-50" />
      </div>

      <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white">
        <div className="px-4 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
          <div className="text-sm font-semibold text-gray-700">Editor</div>
          <div className="flex items-center gap-2">
            <button
              className="text-xs px-3 py-1 rounded-lg border border-gray-200 hover:bg-gray-50"
              onClick={() => editorRef.current?.runCommand("open-import-html")}
            >
              Import HTML
            </button>
            <button
              className="text-xs px-3 py-1 rounded-lg border border-gray-200 hover:bg-gray-50"
              onClick={() => editorRef.current?.runCommand("open-code-editor")}
            >
              View HTML
            </button>
          </div>
        </div>
        <div ref={canvasRef} className="h-[640px]" />
      </div>

      <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white">
        <div className="px-4 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
          <div className="text-sm font-semibold text-gray-700">Preview</div>
          <div className="flex items-center gap-2">
            <button
              className={`text-xs px-3 py-1 rounded-lg border ${
                device === "desktop"
                  ? "border-gray-900 text-gray-900"
                  : "border-gray-200 text-gray-500"
              }`}
              onClick={() => setDevice("desktop")}
            >
              Desktop
            </button>
            <button
              className={`text-xs px-3 py-1 rounded-lg border ${
                device === "mobile"
                  ? "border-gray-900 text-gray-900"
                  : "border-gray-200 text-gray-500"
              }`}
              onClick={() => setDevice("mobile")}
            >
              Mobile
            </button>
          </div>
        </div>
        <iframe
          ref={previewRef}
          title="Email preview"
          className="w-full h-[640px] bg-white"
          style={{ border: "none" }}
        />
      </div>
    </div>
  );
};

export default TemplateEditor;
