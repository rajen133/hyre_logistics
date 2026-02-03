import React from "react";
import { Card, Upload } from "antd";
import { ApiUrl } from "constant";
import { HumeTemplate } from "interfaces";
import { MyButton } from "components";

type AttachmentsCardProps = {
  attachments: HumeTemplate["attachments"];
  attachmentUrls: Record<string, string>;
  isUploading: boolean;
  onUpload: (options: any) => Promise<void>;
  onRemove: (storageKey?: string) => Promise<void>;
  formatBytes: (value?: number) => string;
  getApi: (url: string, params?: any) => Promise<any>;
};

function AttachmentsCard({
  attachments,
  attachmentUrls,
  isUploading,
  onUpload,
  onRemove,
  formatBytes,
  getApi,
}: AttachmentsCardProps) {
  return (
    <Card className="rounded-2xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-base font-semibold text-gray-800">Attachments</div>
          <div className="text-xs text-gray-400">
            Upload images or PDFs to share with recipients
          </div>
        </div>
        <Upload multiple showUploadList={false} accept="image/*,.pdf" customRequest={onUpload}>
          <MyButton name={isUploading ? "Uploading..." : "Add Attachment"} variant="outlined" />
        </Upload>
      </div>
      {attachments && attachments.length > 0 ? (
        <div className="grid sm:grid-cols-2 grid-cols-1 gap-4 mt-4 max-h-[240px] overflow-auto">
          {attachments.map((attachment) => {
            const downloadUrl = attachmentUrls[attachment.storageKey] || "";
            const isImage = attachment.mime?.startsWith("image/");
            return (
              <div
                key={attachment.storageKey}
                className="border border-gray-200 rounded-2xl p-3 flex gap-3"
              >
                {isImage && downloadUrl ? (
                  <img
                    src={downloadUrl}
                    alt={attachment.name}
                    className="rounded-xl max-h-[120px] max-w-[120px] object-cover"
                  />
                ) : (
                  <div className="h-[120px] w-[120px] rounded-xl bg-gray-50 flex items-center justify-center text-xs text-gray-500">
                    {isImage ? "LOADING" : "FILE"}
                  </div>
                )}
                <div className="flex-1">
                  <div className="text-sm font-semibold text-gray-800">{attachment.name}</div>
                  <div className="text-xs text-gray-400 mt-1">
                    {attachment.mime || "file"} {formatBytes(attachment.size)}
                  </div>
                  <div className="flex items-center gap-2 mt-3">
                    <button
                      className="text-sm text-blue-600"
                      onClick={async () => {
                        const res = await getApi(ApiUrl.file.fetch_hume, {
                          key: attachment.storageKey,
                        });
                        const url = res?.data?.url;
                        if (url) window.open(url, "_blank");
                      }}
                    >
                      Download
                    </button>
                    <button
                      className="text-sm text-red-500"
                      onClick={() => onRemove(attachment.storageKey)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-sm text-gray-400 mt-4">No attachments uploaded yet.</div>
      )}
    </Card>
  );
}

export default AttachmentsCard;
