import React, { useRef, useState } from "react";
import { Upload } from "antd";
import { DocumentIcon, MyButton, PreviewIcon, ViewFile, TickIcon } from "components";
import { AppIconType, IOrder } from "interfaces";
import { useFormikContext } from "formik";
import { useApiManager } from "hooks";
import { useAppContext } from "context";
import { getIconsHandler } from "utils";
import { Api } from "services";
import { ApiUrl } from "constant";
import { CloseOutlined } from "@ant-design/icons";

type UploadToastState = "uploading" | "completed" | null;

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
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const { values, setFieldValue } = useFormikContext<IOrder>();
  const { uploadFileHandler } = useApiManager();
  const { putApi, deleteApi } = Api();
  const {
    handler: { withLoading, setError },
  } = useAppContext();
  const DeleteIcon = getIconsHandler(AppIconType.DELETE);
  const EditIcon = getIconsHandler(AppIconType.EDIT);

  const isEdit = !!values?._id;
  const mediaList = values?.media || [];
  const hasFiles = mediaList.length > 0;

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
    setTimeout(() => setUploadToast(null), 3000);
  };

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
        const updatedMedia = res?.data?.media || [...mediaList, key];
        await setFieldValue("media", updatedMedia);
      } else {
        await setFieldValue("media", [...mediaList, key]);
      }
      finishProgress();
    } catch (err: any) {
      clearInterval(progressRef.current!);
      setUploadToast(null);
      setError(err?.message || "Failed to upload file");
    }
  };

  const handleEditOpen = (key: string) => {
    setEditKey(key);
    setEditFileName(getFileName(key));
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
            const updatedMedia =
              res?.data?.media || mediaList.map((k) => (k === editKey ? newKey : k));
            await setFieldValue("media", updatedMedia);
          } else {
            setFieldValue(
              "media",
              mediaList.map((k) => (k === editKey ? newKey : k))
            );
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
        setFieldValue(
          "media",
          mediaList.filter((k) => k !== key)
        );
      });
    } catch (err: any) {
      setError(err?.message || "Failed to delete file");
    }
  };

  const getFileName = (key: string) => key.split("/").pop() || key;

  const handlePreview = (key: string) => {
    setPreviewKey(key);
    setTimeout(() => {
      previewRef.current?.querySelector<HTMLElement>(".ant-image-img")?.click();
    }, 200);
  };

  return (
    <div className="flex flex-col gap-2">
      {/* File list */}
      {hasFiles && (
        <div className="flex flex-col gap-2">
          {mediaList.map((key, index) => (
            <div key={index} className="flex flex-col gap-2">
              {/* File row */}
              <div className="flex items-center justify-between gap-2 bg-white px-3 py-2 rounded-xl border-b-2 border-gray-300">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="text-gray-400 shrink-0 cursor-pointer hover:text-gray-700"
                    onClick={() => handlePreview(key)}
                  >
                    <PreviewIcon />
                  </span>
                  <span className="text-sm font-medium text-gray-700 truncate">
                    {getFileName(key)}
                  </span>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span
                    className="cursor-pointer text-sm text-gray-600 hover:text-gray-900"
                    onClick={() => handleEditOpen(key)}
                  >
                    <EditIcon />
                  </span>
                  <span
                    onClick={() => handleDelete(key)}
                    className="cursor-pointer text-sm text-gray-600 hover:text-red-700"
                  >
                    <DeleteIcon />
                  </span>
                </div>
              </div>

              {/* Edit container */}
              {editKey === key && (
                <>
                  <div className="w-96 h-36 rounded-md p-1 border-2 border-gray-300 opacity-100 flex items-center justify-center">
                    <Upload showUploadList={false} beforeUpload={handleSelectNewFile}>
                      <div
                        className="flex flex-col items-center justify-center gap-1 border-2 border-dashed border-black bg-[#E9E9E9] rounded-sm cursor-pointer"
                        style={{ width: 114, height: 127 }}
                      >
                        {pendingFile ? (
                          <>
                            <img
                              src={URL.createObjectURL(pendingFile)}
                              alt="new-file"
                              className="max-h-12 max-w-[100px] object-contain"
                            />
                            <span className="text-xs text-gray-500 truncate max-w-[100px]">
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
                            <input
                              type="text"
                              value={editFileName}
                              onChange={(e) => setEditFileName(e.target.value)}
                              onClick={(e) => e.stopPropagation()}
                              className="text-xs text-gray-600 text-center bg-transparent outline-none w-[100px] truncate"
                            />
                          </>
                        )}
                      </div>
                    </Upload>
                  </div>
                  <div className="flex items-center gap-14 self-center">
                    <MyButton
                      name="Cancel"
                      variant="outlined"
                      onClick={() => {
                        setEditKey(null);
                        setPendingFile(null);
                      }}
                    />
                    <MyButton
                      name={pendingFile ? "Upload" : "Edit"}
                      variant="filled"
                      color="blue"
                      onClick={handleUploadOrEdit}
                      className="!bg-blue-600 hover:!bg-blue-700 !text-white"
                    />
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Add new / Add new document button */}
      {!open && (
        <MyButton
          onClick={() => setOpen(true)}
          iconType={AppIconType.ADD}
          variant="text"
          color="blue"
          name={hasFiles ? "Add new" : "Add new document"}
        />
      )}

      {/* Step 1: DocumentIcon drop area — shown when open and no file selected yet */}
      {open && !pendingUploadFile && (
        <Upload showUploadList={false} beforeUpload={handleSelectUploadFile}>
          <DocumentIcon className="cursor-pointer" />
        </Upload>
      )}

      {/* Step 2: Preview interface — shown after file is selected */}
      {open && pendingUploadFile && (
        <div className="flex flex-col items-center gap-3">
          <div className="w-full max-w-[397px] min-h-[138px] rounded-lg p-4 border-2 border-dashed border-gray-300 flex flex-col gap-4 items-center justify-center">
            <svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z"
                stroke="#6B7280"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <polyline
                points="14 2 14 8 20 8"
                stroke="#6B7280"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-sm text-gray-700 truncate max-w-[180px] px-2 text-center">
              {pendingUploadFile.name}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <MyButton
              name="Cancel"
              variant="outlined"
              onClick={() => {
                setOpen(false);
                setPendingUploadFile(null);
              }}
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

      {/* Upload Toast */}
      {uploadToast && (
        <div className="fixed right-24 top-1/2 -translate-y-1/2 z-50 w-full max-w-[397px] min-h-[112px] rounded-lg p-2 flex flex-col gap-3 border-l-[8px] border-[#51AD5C] bg-white overflow-hidden shadow-[3px_4px_5.6px_0px_#00000026,0px_-4px_5.6px_0px_#00000026]">
          {uploadToast === "uploading" && (
            <div className="bg-white">
              <div className="bg-blue-100 px-4 py-2">
                <span className="text-blue-600 font-semibold text-xl">Uploading your file</span>
              </div>
              <div className="px-4 py-3 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-green-700 truncate max-w-[160px]">
                    {uploadingFileName}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xl text-green-600">{uploadProgress}% completed</span>
                    <button
                      onClick={() => {
                        clearInterval(progressRef.current!);
                        setUploadToast(null);
                      }}
                      className="w-8 h-8 top-5 left-[349px]bg-[#EEEEEE] shadow-[0px_1px_4px_0px_#00000040] rounded-full"
                    >
                      <CloseOutlined />
                    </button>
                  </div>
                </div>
                <div className="w-full h-1.5 bg-gray-200 rounded-full">
                  <div
                    className="h-1.5 bg-green-500 rounded-full transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
                <span className="text-xs text-gray-400">
                  {(((uploadProgress / 100) * uploadingFileSize) / 1024 / 1024).toFixed(1)}MB /
                  {(uploadingFileSize / 1024 / 1024).toFixed(1)}MB
                </span>
              </div>
            </div>
          )}
          {uploadToast === "completed" && (
            <div className="bg-white px-4 py-4 flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <TickIcon />
                <span className="text-green-600 font-semibold text-sm">Upload Completed</span>
              </div>
              <span className="text-gray-500 text-sm">The file has been uploaded!</span>
            </div>
          )}
        </div>
      )}

      {/* Hidden ViewFile for Ant Design built-in preview */}
      {previewKey && (
        <div ref={previewRef} className="hidden">
          <ViewFile name={[previewKey]} canPreview={true} />
        </div>
      )}
    </div>
  );
}
