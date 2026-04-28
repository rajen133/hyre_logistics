import React, { useEffect, useRef, useState } from "react";
import { Upload } from "antd";
import {
  DocumentIcon,
  MyButton,
  PreviewIcon,
  ViewFile,
  TickIcon,
  FileIcon,
  DocumentEditIcon,
  DocumentDeleteIcon,
  WarningIcon,
  InfoIcon,
} from "components";
import { AppIconType, IOrder } from "interfaces";
import { MediaTypeEnum } from "interfaces/enum.interface";
import { useFormikContext } from "formik";
import { useApiManager } from "hooks";
import { useAppContext } from "context";
import { Api } from "services";
import { ApiUrl } from "constant";
import { CloseOutlined } from "@ant-design/icons";

type UploadToastState = "uploading" | "completed" | "failed" | null;
type OrderMediaItem = NonNullable<NonNullable<IOrder["media"]>[number]>;
type LegacyMediaObject = Partial<OrderMediaItem> & {
  mediaType?: MediaTypeEnum | string;
  documents?: string[];
  document?: string[];
  remarks?: string;
  [key: string]: any;
};
type LegacyMediaItem = OrderMediaItem | string | LegacyMediaObject;
type MediaEntry = {
  key: string;
  mediaIndex: number;
  documentIndex: number;
};

const COMPLETED_TOAST_DURATION = 3000;
const ALLOWED_UPLOAD_EXTENSIONS = new Set([
  "pdf",
  "doc",
  "docx",
  "xls",
  "xlsx",
  "csv",
  "png",
  "jpg",
  "jpeg",
  "gif",
  "webp",
  "bmp",
  "txt",
]);
const DEFAULT_REMARKS = "";
const DEFAULT_MEDIA_TYPE = ((MediaTypeEnum as unknown as Record<string, MediaTypeEnum>).DOCUMENT ||
  Object.values(MediaTypeEnum)[0]) as MediaTypeEnum;

const isImageFile = (file: File) =>
  file.type.startsWith("image/") || /\.(png|jpe?g|gif|webp|bmp|svg)$/i.test(file.name);

const isSupportedUploadFile = (file: File) => {
  const extension = file.name.split(".").pop()?.toLowerCase() || "";
  return ALLOWED_UPLOAD_EXTENSIONS.has(extension);
};

const isMediaObject = (item: LegacyMediaItem): item is LegacyMediaObject =>
  typeof item === "object" && item !== null && !Array.isArray(item);

const getLegacyDocuments = (item: LegacyMediaObject) => {
  const legacyDocument = item.document;
  return Array.isArray(legacyDocument)
    ? legacyDocument.filter((doc): doc is string => typeof doc === "string" && !!doc)
    : [];
};

const getDefaultMediaType = (items: LegacyMediaItem[]) => {
  const matchedItem = items.find(
    (item): item is LegacyMediaObject => isMediaObject(item) && typeof item.mediaType === "string"
  );

  return (matchedItem?.mediaType as MediaTypeEnum) || DEFAULT_MEDIA_TYPE;
};

const normalizeMediaList = (items: LegacyMediaItem[]): OrderMediaItem[] => {
  const defaultMediaType = getDefaultMediaType(items);

  return items.reduce<OrderMediaItem[]>((acc, item) => {
    if (typeof item === "string") {
      acc.push({
        mediaType: defaultMediaType,
        documents: [item],
        remarks: DEFAULT_REMARKS,
      } as OrderMediaItem);
      return acc;
    }

    const documents = Array.isArray(item.documents)
      ? item.documents.filter((doc): doc is string => typeof doc === "string" && !!doc)
      : getLegacyDocuments(item);

    if (!documents.length) return acc;

    acc.push({
      ...item,
      mediaType: (item.mediaType as MediaTypeEnum) || defaultMediaType,
      documents,
      remarks: item.remarks || DEFAULT_REMARKS,
    } as OrderMediaItem);

    return acc;
  }, []);
};

const mediaListsMatch = (left: LegacyMediaItem[], right: OrderMediaItem[]) => {
  if (left.length !== right.length) return false;

  return left.every((item, index) => {
    const normalizedItem = normalizeMediaList([item])[0];
    const nextItem = right[index];

    if (!normalizedItem || !nextItem) return false;

    return (
      normalizedItem.mediaType === nextItem.mediaType &&
      normalizedItem.remarks === nextItem.remarks &&
      normalizedItem.documents.length === nextItem.documents.length &&
      normalizedItem.documents.every((doc, docIndex) => doc === nextItem.documents[docIndex])
    );
  });
};

const buildMediaEntries = (items: OrderMediaItem[]) =>
  items.reduce<MediaEntry[]>((acc, item, mediaIndex) => {
    item.documents.forEach((key, documentIndex) => {
      if (!key) return;
      acc.push({ key, mediaIndex, documentIndex });
    });

    return acc;
  }, []);

export function ManageDocuments() {
  const [open, setOpen] = useState(false);
  const [pendingUploadFile, setPendingUploadFile] = useState<File | null>(null);
  const [previewKey, setPreviewKey] = useState<string | null>(null);
  const [uploadToast, setUploadToast] = useState<UploadToastState>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadingFileName, setUploadingFileName] = useState("");
  const [uploadingFileSize, setUploadingFileSize] = useState(0);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [editKey, setEditKey] = useState<string | null>(null);
  const [editFileName, setEditFileName] = useState("");
  const [editFileExtension, setEditFileExtension] = useState("");
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [pendingFilePreview, setPendingFilePreview] = useState<string | null>(null);
  const [deleteKey, setDeleteKey] = useState<string | null>(null);
  const [renamedFiles, setRenamedFiles] = useState<Record<string, string>>({});
  const previewRef = useRef<HTMLDivElement>(null);
  const { values, setFieldValue } = useFormikContext<IOrder>();
  const { uploadFileHandler } = useApiManager();
  const { putApi, deleteApi } = Api();
  const {
    handler: { withLoading, setError },
  } = useAppContext();

  const isEdit = !!values?._id;
  const rawMediaList = ((values?.media || []) as LegacyMediaItem[]).filter(Boolean);
  const mediaList = normalizeMediaList(rawMediaList);
  const mediaEntries = buildMediaEntries(mediaList);
  const hasFiles = mediaEntries.length > 0;
  const isPendingUploadFileInvalid =
    !!pendingUploadFile && !isSupportedUploadFile(pendingUploadFile);

  useEffect(() => {
    if (!pendingFile || !isImageFile(pendingFile)) {
      setPendingFilePreview(null);
      return;
    }

    const objectUrl = URL.createObjectURL(pendingFile);
    setPendingFilePreview(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [pendingFile]);

  useEffect(() => {
    if (!rawMediaList.length) return;
    if (mediaListsMatch(rawMediaList, mediaList)) return;
    setFieldValue("media", mediaList);
  }, [mediaList, rawMediaList, setFieldValue]);

  const handleSelectUploadFile = (file: File) => {
    setPendingUploadFile(file);
    return false;
  };

  const startProgressSimulation = () => {
    setUploadProgress(0);
    setUploadToast("uploading");
    progressRef.current = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 90) {
          clearInterval(progressRef.current!);
          return 90;
        }
        return prev + 10;
      });
    }, 300);
  };

  const finishProgress = () => {
    clearInterval(progressRef.current!);
    setUploadProgress(100);
    setUploadToast("completed");
    setTimeout(() => setUploadToast(null), COMPLETED_TOAST_DURATION);
  };

  const createMediaItem = (key: string): OrderMediaItem =>
    ({
      mediaType: getDefaultMediaType(rawMediaList),
      documents: [key],
      remarks: DEFAULT_REMARKS,
    }) as OrderMediaItem;

  const replaceMediaKey = (targetKey: string, nextKey: string) =>
    mediaList.map((item) => ({
      ...item,
      documents: item.documents.map((documentKey) =>
        documentKey === targetKey ? nextKey : documentKey
      ),
    }));

  const handleUpload = async () => {
    if (!pendingUploadFile) return;
    const file = pendingUploadFile;
    setUploadingFileName(file.name);
    setUploadingFileSize(file.size);
    setOpen(false);
    setPendingUploadFile(null);
    startProgressSimulation();
    try {
      const key = await uploadFileHandler(file);
      if (isEdit) {
        const res: any = await putApi(ApiUrl.package.put_media(values._id, key), { key });
        const updatedMedia = normalizeMediaList(
          (res?.data?.media as LegacyMediaItem[]) || [...mediaList, createMediaItem(key)]
        );
        await setFieldValue("media", updatedMedia);
      } else {
        await setFieldValue("media", [...mediaList, createMediaItem(key)]);
      }
      finishProgress();
    } catch (err: any) {
      clearInterval(progressRef.current!);
      setUploadToast("failed");
      setTimeout(() => setUploadToast(null), COMPLETED_TOAST_DURATION);
      setError(err?.message || "Failed to upload file");
    }
  };

  const handleEditOpen = (key: string) => {
    const currentFileName = renamedFiles[key] || getFileName(key);
    const lastDotIndex = currentFileName.lastIndexOf(".");

    setOpen(false);
    setPendingUploadFile(null);
    setDeleteKey(null);
    setEditKey(key);
    setEditFileName(lastDotIndex > 0 ? currentFileName.slice(0, lastDotIndex) : currentFileName);
    setEditFileExtension(lastDotIndex > 0 ? currentFileName.slice(lastDotIndex) : "");
    setPendingFile(null);
  };

  const handleSelectNewFile = (file: File) => {
    setPendingFile(file);
    return false;
  };

  const handleUploadOrEdit = async () => {
    if (!editKey) return;
    try {
      await withLoading(async () => {
        let newKey = editKey;
        if (pendingFile) {
          newKey = await uploadFileHandler(pendingFile);
          if (isEdit) {
            const res: any = await putApi(ApiUrl.package.put_media(values._id, newKey), {
              key: newKey,
            });
            const updatedMedia = normalizeMediaList(
              (res?.data?.media as LegacyMediaItem[]) || replaceMediaKey(editKey, newKey)
            );
            await setFieldValue("media", updatedMedia);
          } else {
            await setFieldValue("media", replaceMediaKey(editKey, newKey));
          }
          setRenamedFiles((prev) => {
            const next = { ...prev };
            delete next[editKey];
            return next;
          });
        } else {
          const trimmedFileName = editFileName.trim();
          if (trimmedFileName) {
            setRenamedFiles((prev) => ({
              ...prev,
              [editKey]: `${trimmedFileName}${editFileExtension}`,
            }));
          }
        }
        setEditKey(null);
        setPendingFile(null);
      });
    } catch (err: any) {
      setError(err?.message || "Failed to update file");
    }
  };

  const handleDelete = async (key: string) => {
    try {
      await withLoading(async () => {
        if (isEdit) {
          await deleteApi(ApiUrl.package.delete_media(values._id, key));
        }
        setRenamedFiles((prev) => {
          const next = { ...prev };
          delete next[key];
          return next;
        });
        await setFieldValue(
          "media",
          mediaList
            .map((item) => ({
              ...item,
              documents: item.documents.filter((documentKey) => documentKey !== key),
            }))
            .filter((item) => item.documents.length > 0)
        );
      });
    } catch (err: any) {
      setError(err?.message || "Failed to delete file");
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteKey) return;
    await handleDelete(deleteKey);
    setDeleteKey(null);
  };

  const getFileName = (key?: string | null) => (key ? key.split("/").pop() || key : "");
  const getDisplayFileName = (key?: string | null) =>
    key ? renamedFiles[key] || getFileName(key) : "";

  const handlePreview = (key: string) => {
    setPreviewKey(key);
    setTimeout(() => {
      previewRef.current?.querySelector<HTMLElement>(".ant-image-img")?.click();
    }, 200);
  };

  const editSectionClass = (isOpen: boolean) =>
    `overflow-hidden transform-gpu transition-all duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
      isOpen
        ? "max-h-[320px] opacity-100 translate-y-0 scale-100 mt-2"
        : "max-h-0 opacity-0 -translate-y-1 scale-95 pointer-events-none"
    }`;

  const deleteSectionClass = (isOpen: boolean) =>
    `flex w-full justify-center overflow-hidden transform-gpu transition-all duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
      isOpen
        ? "max-h-[220px] opacity-100 translate-y-0 scale-100 mt-2"
        : "max-h-0 opacity-0 -translate-y-1 scale-95 pointer-events-none"
    }`;

  type TransitionPanelProps = {
    open: boolean;
    children: React.ReactNode;
  };

  const TransitionPanel = ({ open, children }: TransitionPanelProps) => {
    const [mounted, setMounted] = useState(open);
    const [expanded, setExpanded] = useState(open);
    const [renderedChildren, setRenderedChildren] = useState(children);

    useEffect(() => {
      if (open) {
        setMounted(true);
        setRenderedChildren(children);
        const frame = requestAnimationFrame(() => setExpanded(true));
        return () => cancelAnimationFrame(frame);
      }

      setExpanded(false);
      const timer = setTimeout(() => setMounted(false), 1000);
      return () => clearTimeout(timer);
    }, [open, children]);

    if (!mounted) return null;

    return (
      <div
        className={`overflow-hidden transform-gpu transition-all duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          expanded
            ? "max-h-[500px] opacity-100 translate-y-0 scale-100"
            : "max-h-0 opacity-0 -translate-y-2 scale-95 pointer-events-none"
        }`}
      >
        {renderedChildren}
      </div>
    );
  };

  return (
    <div className="relative flex w-full flex-col gap-2">
      {hasFiles && (
        <div className="flex flex-col gap-2">
          {mediaEntries.map(({ key }, index) => (
            <div key={index} className="flex flex-col gap-0">
              <div className="flex flex-col gap-3 rounded-xl border-b-2 border-gray-300 bg-white px-3 py-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className="cursor-pointer shrink-0 text-gray-400 hover:text-gray-700"
                    onClick={() => handlePreview(key)}
                  >
                    <PreviewIcon />
                  </span>
                  <span className="min-w-0 break-all text-sm font-medium text-black sm:truncate">
                    {getDisplayFileName(key)}
                  </span>
                </div>
                <div className="flex shrink-0 items-center gap-3 self-end sm:self-auto">
                  <span
                    className="cursor-pointer text-sm text-gray-600 hover:text-gray-900"
                    onClick={() => handleEditOpen(key)}
                  >
                    <DocumentEditIcon />
                  </span>
                  <span
                    onClick={() => {
                      setOpen(false);
                      setPendingUploadFile(null);
                      setEditKey(null);
                      setPendingFile(null);
                      setDeleteKey(key);
                    }}
                    className="cursor-pointer text-sm text-gray-600 hover:text-red-700"
                  >
                    <DocumentDeleteIcon />
                  </span>
                </div>
              </div>

              <div className={editSectionClass(editKey === key)}>
                <div className="flex flex-col gap-2">
                  <div className="flex min-h-36 w-full max-w-96 self-center items-center justify-center rounded-md border-2 border-[#737070] p-1 opacity-100">
                    <Upload showUploadList={false} beforeUpload={handleSelectNewFile}>
                      <div className="flex min-h-[127px] w-full max-w-[114px] cursor-pointer flex-col items-center justify-center gap-4 rounded-sm border border-dashed border-black bg-[#E9E9E9] p-4">
                        {pendingFile ? (
                          <>
                            <img
                              src={pendingFilePreview || URL.createObjectURL(pendingFile)}
                              alt="new-file"
                              className="max-h-12 max-w-[100px] object-contain"
                            />
                            <span className="max-w-[100px] truncate text-sm text-[#7D7D7D]">
                              {pendingFile.name}
                            </span>
                          </>
                        ) : (
                          <>
                            <ViewFile
                              name={[key]}
                              canPreview={false}
                              className="max-h-12 max-w-[100px] object-contain"
                            />
                            <div className="flex items-center justify-center w-[60px]">
                              <input
                                type="text"
                                value={editFileName}
                                onChange={(e) => setEditFileName(e.target.value)}
                                onClick={(e) => e.stopPropagation()}
                                className="min-w-0 flex-1 m-0 p-0 truncate border-none bg-transparent text-right text-xs text-gray-600 outline-none ring-0 shadow-none focus:border-none focus:outline-none focus:ring-0 focus:shadow-none"
                              />

                              {!!editFileExtension && (
                                <span className="shrink-0 whitespace-nowrap text-xs text-gray-600">
                                  {editFileExtension}
                                </span>
                              )}
                            </div>
                          </>
                        )}
                      </div>
                    </Upload>
                  </div>
                  <div className="flex w-full flex-wrap items-center justify-center gap-4 self-center sm:gap-14">
                    <MyButton
                      name="Cancel"
                      variant="outlined"
                      onClick={() => {
                        setEditKey(null);
                        setPendingFile(null);
                      }}
                      className="!border-[#0781FF] !text-[#0781FF] hover:!border-[#4096FF] hover:!bg-white hover:!text-[#4096FF]"
                    />
                    <MyButton
                      name={pendingFile ? "Upload" : "Edit"}
                      variant="filled"
                      color="blue"
                      onClick={handleUploadOrEdit}
                      className="!bg-blue-600 hover:!bg-blue-700 !text-white"
                    />
                  </div>
                </div>
              </div>

              <div className={deleteSectionClass(deleteKey === key)}>
                <div className="flex w-full max-w-[345px] flex-col gap-6 self-center rounded-[16px] border-2 border-black bg-white px-4 pt-2 pb-3 text-center">
                  <div className="flex flex-col gap-1">
                    <span className="text-base font-medium leading-none tracking-normal text-center text-black/80">
                      Are you sure you want to delete
                    </span>
                    <span className="text-base font-medium leading-none tracking-normal text-center text-black/80">
                      {getDisplayFileName(deleteKey)}?
                    </span>
                  </div>
                  <div className="mx-auto flex w-full max-w-[220px] items-center justify-between gap-4 sm:max-w-[174px] sm:gap-14">
                    <button
                      type="button"
                      onClick={() => setDeleteKey(null)}
                      className="flex h-[27px] w-[59.5px] items-center justify-center rounded-lg border-2 border-black bg-white px-2 py-1 text-base leading-none text-black/80"
                    >
                      No
                    </button>
                    <button
                      type="button"
                      onClick={handleDeleteConfirm}
                      className="flex h-[27px] w-[59.5px] items-center justify-center rounded-lg border-2 border-black bg-black px-2 py-1 text-base leading-none !text-white"
                    >
                      Yes
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div
        className={`flex w-full justify-center overflow-hidden transform-gpu transition-all duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open
            ? "max-h-0 opacity-0 -translate-y-2 scale-95 pointer-events-none"
            : "max-h-[120px] opacity-100 translate-y-0 scale-100 mt-2"
        }`}
      >
        <MyButton
          onClick={() => {
            setEditKey(null);
            setDeleteKey(null);
            setPendingFile(null);
            setOpen(true);
          }}
          iconType={AppIconType.ADD}
          variant="text"
          color="blue"
          name={hasFiles ? "Add new" : "Add new document"}
          className={
            hasFiles
              ? "!w-fit self-center !bg-[#E6F4FF] px-3 mt-3 transition-colors hover:!bg-[#BAE0FF] hover:!text-[#0958D9]"
              : ""
          }
        />
      </div>

      <TransitionPanel open={open}>
        {open && !pendingUploadFile && (
          <div className="flex flex-col items-center gap-3 transition">
            <Upload
              showUploadList={false}
              beforeUpload={handleSelectUploadFile}
              className="flex items-center justify-center"
            >
              <DocumentIcon className="h-auto w-full max-w-[320px] cursor-pointer" />
            </Upload>
            <TransitionPanel open={open && !pendingUploadFile}>
              <MyButton
                name="Cancel"
                variant="outlined"
                onClick={() => {
                  setOpen(false);
                  setPendingUploadFile(null);
                }}
                className="!border-[#0781FF] !text-[#0781FF] hover:!border-[#4096FF] hover:!bg-white hover:!text-[#4096FF]"
              />
            </TransitionPanel>
          </div>
        )}

        {open && pendingUploadFile && !isPendingUploadFileInvalid && (
          <div className="flex flex-col items-center gap-3">
            <div className="flex min-h-[138px] w-full max-w-[397px] flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed border-[#737070] p-4">
              <FileIcon />
              <span className="max-w-full break-all px-2 text-center text-xl text-gray-600 sm:max-w-[180px] sm:truncate">
                {pendingUploadFile.name}
              </span>
            </div>
            <div className="flex w-full flex-wrap items-center justify-center gap-4 sm:gap-14">
              <MyButton
                name="Cancel"
                variant="outlined"
                onClick={() => {
                  setOpen(false);
                  setPendingUploadFile(null);
                }}
                className="!border-[#0781FF] !text-[#0781FF] hover:!border-[#4096FF] hover:!bg-white hover:!text-[#4096FF]"
              />
              <MyButton
                name="Upload"
                variant="filled"
                color="blue"
                onClick={handleUpload}
                className="!bg-blue-600 hover:!bg-blue-700 !text-white"
              />
            </div>
          </div>
        )}

        {open && pendingUploadFile && isPendingUploadFileInvalid && (
          <div className="flex flex-col items-center gap-3">
            <div className="flex w-full max-w-[397px] flex-col items-start gap-1">
              <div className="flex min-h-[138px] w-full flex-col items-center justify-center gap-4 rounded-lg border-2 border-[#D80000] p-4">
                <FileIcon />
                <span className="max-w-full break-all px-2 text-center text-xl text-gray-600 sm:max-w-[180px] sm:truncate">
                  {pendingUploadFile.name}
                </span>
              </div>
              <div className="flex w-full max-w-[103px] items-center gap-1 text-left text-xs text-[#F41212]">
                <InfoIcon />
                <span>Invalid format</span>
              </div>
            </div>
            <MyButton
              name="Cancel"
              variant="outlined"
              onClick={() => {
                setOpen(false);
                setPendingUploadFile(null);
              }}
              className="!border-[#0781FF] !text-[#0781FF] hover:!border-[#4096FF] hover:!bg-white hover:!text-[#4096FF]"
            />
          </div>
        )}
      </TransitionPanel>

      {uploadToast && (
        <div
          className={`absolute left-1/2 top-1/2 z-50 flex w-[calc(100%-1rem)] max-w-[397px] -translate-x-1/2 -translate-y-1/2 gap-3 overflow-hidden rounded-lg bg-white shadow-[3px_4px_5.6px_0px_#00000026,0px_-4px_5.6px_0px_#00000026] ${
            uploadToast === "completed"
              ? "border-l-[8px] border-[#51AD5C]"
              : uploadToast === "failed"
                ? "border-l-[8px] border-[#FB0C0C]"
                : ""
          }`}
        >
          {uploadToast === "uploading" && (
            <div className="h-[112px] w-full overflow-hidden rounded-lg bg-white shadow-[3px_4px_5.6px_0px_#00000026,0px_-4px_5.6px_0px_#00000026]">
              <div className="flex h-full flex-col">
                <div className="bg-[#DCEBFF] px-4 py-2">
                  <span className="text-xl font-medium leading-7 text-[#0781FF]">
                    Uploading your file
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between px-4 py-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 flex-1 flex-col gap-3">
                      <div className="flex w-full flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                        <span className="min-w-0 flex-1 break-all text-sm text-[#656565] sm:truncate">
                          {uploadingFileName}
                        </span>
                        <div className="shrink-0 text-left text-[12px] leading-4 text-[#656161] sm:text-right">
                          <div>{uploadProgress}% completed</div>
                          <div className="ml-2">
                            {(((uploadProgress / 100) * uploadingFileSize) / 1024 / 1024).toFixed(
                              1
                            )}
                            MB/
                            {(uploadingFileSize / 1024 / 1024).toFixed(1)}MB
                          </div>
                        </div>
                      </div>
                      <div className="h-[5px] w-full rounded-full bg-[#D9D9D9]">
                        <div
                          className="h-[5px] rounded-full bg-[#51AD5C] transition-all duration-300"
                          style={{ width: `${uploadProgress}%` }}
                        />
                      </div>
                    </div>
                    <div className="shrink-0 self-start">
                      <button
                        onClick={() => {
                          clearInterval(progressRef.current!);
                          setUploadToast(null);
                        }}
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EEEEEE] text-[#555555] shadow-[0px_1px_4px_0px_#00000040]"
                      >
                        <CloseOutlined />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          {uploadToast === "completed" && (
            <div className="flex min-h-[112px] w-full flex-col gap-1 bg-white px-4 py-4">
              <div className="flex items-center gap-3">
                <TickIcon />
                <span className="text-xl font-semibold text-green-600">Upload Completed</span>
              </div>
              <span className="text-sm text-gray-500">The file has been uploaded!</span>
            </div>
          )}
          {uploadToast === "failed" && (
            <div className="flex min-h-[112px] w-full flex-col gap-1 bg-white px-4 py-4">
              <div className="flex items-center gap-3">
                <WarningIcon />
                <span className="text-xl font-semibold text-[#D80000]">Upload Failed</span>
              </div>
              <div className="flex flex-col gap-[2px]">
                <span className="text-sm text-gray-500">
                  There has been a problem uploading your file.
                </span>
                <span className="text-sm text-gray-500">Please try again!</span>
              </div>
            </div>
          )}
        </div>
      )}

      {previewKey && (
        <div ref={previewRef} className="hidden">
          <ViewFile name={[previewKey]} canPreview={true} />
        </div>
      )}
    </div>
  );
}
