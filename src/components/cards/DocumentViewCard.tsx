import React, { useState } from "react";
import { getIconHelper, getFileDetails, downloadFileHandler } from "utils";
import { IconTypeEnum } from "interfaces";
import { ViewFileComponent } from "components";
import { SUPPORTED_PREVIEW_EXTENSION } from "configs";

interface PropsInterface {
  filePath: string;
  canDownload?: boolean;
  deleteHandler?(): any;
  isImageView?: boolean;
}
function DocumentViewCard({
  filePath,
  canDownload,
  deleteHandler,
  isImageView,
}: PropsInterface) {
  const [previewOpen, setPreviewOpen] = useState(false);
  const { isImage, extension, name, Icon } = getFileDetails(filePath);
  const [imageError, setImageError] = useState(false);
  const DownloadIcon = getIconHelper(IconTypeEnum.DOWNLOAD);
  const DeleteIcon = getIconHelper(IconTypeEnum.DELETE);
  const canPreview = SUPPORTED_PREVIEW_EXTENSION.some(
    (e) => e == "." + extension?.toLowerCase(),
  );
  if (isImageView && isImage) {
    return (
      <div
        className={
          "relative border-2 rounded-md border-gray-100 w-[150px] cursor-pointer h-[150px]"
        }
      >
        <img
          src={filePath}
          alt={"upload-image"}
          className={"w-full h-full object-contain "}
        />
        <div
          className={
            "absolute flex justify-end p-2 gap-2 top-0 left-0 bg-black h-full w-full bg-opacity-10"
          }
        >
          {canDownload && filePath && (
            <div
              data-testid={"document_view_download_icon"}
              onClick={() => downloadFileHandler(filePath, name)}
              className={
                "flex items-center justify-center h-[40px] w-[40px] bg-gray-100 rounded-md text-gray-500 "
              }
            >
              <DownloadIcon className={"text-[22px]"} />
            </div>
          )}
          {typeof deleteHandler === "function" && filePath && (
            <div
              data-testid={"document_view_delete_icon"}
              onClick={deleteHandler}
              className={
                "flex items-center justify-center h-[30px] w-[30px] bg-red-100 rounded-md text-red-500 text-[18px]"
              }
            >
              <DeleteIcon />
            </div>
          )}
        </div>
      </div>
    );
  }
  return (
    <>
      <div
        onClick={() => canPreview && setPreviewOpen(true)}
        className={`flex flex-1  justify-between items-center border-[1px] border-gray-300 overflow-hidden rounded-md min-h-[50px] w-full  cursor-pointer`}
      >
        <div
          className={
            "flex flex-1 items-center gap-3 h-full w-full overflow-hidden"
          }
        >
          <div
            className={
              "flex justify-center items-center bg-blue-100  w-[50px] h-full overflow-hidden border-r-[1px]  border-gray-300"
            }
          >
            {isImage && !imageError ? (
              <img
                onError={() => {
                  setImageError(true);
                }}
                src={filePath}
                alt={"upload-image"}
                className={"w-full h-full object-cover overflow-hidden "}
              />
            ) : (
              <Icon
                data-testid={"document_view_file_icon"}
                className={"text-[22px] text-blue-500"}
              />
            )}
          </div>
          <div className={"flex flex-col text-[14px]"}>
            <span
              className={`font-displaySemiBold ${
                canPreview && " hover:text-green-500 hover:underline"
              } `}
            >
              {name?.slice(0, 18)}
              {name?.length > 18 && "..."}
            </span>
            <span className={" text-gray-500 uppercase text-[12px]"}>
              {extension}
            </span>
          </div>
        </div>
        <div className={"flex gap-2 h-full mr-2"}>
          {canDownload && filePath && (
            <div
              data-testid={"document_view_download_icon"}
              onClick={() => downloadFileHandler(filePath, name)}
              className={
                "flex items-center justify-center h-full w-[40px]  rounded-md text-gray-500 "
              }
            >
              <DownloadIcon className={"text-[20px]"} />
            </div>
          )}
          {typeof deleteHandler === "function" && filePath && (
            <div
              data-testid={"document_view_delete_icon"}
              onClick={deleteHandler}
              className={
                "flex items-center justify-center h-[40px] w-[40px] bg-red-100 rounded-md text-red-500 text-[18px]"
              }
            >
              <DeleteIcon />
            </div>
          )}
        </div>
      </div>
      {previewOpen && (
        <ViewFileComponent
          closeHandler={() => setPreviewOpen(false)}
          file={filePath}
        />
      )}
    </>
  );
}

export default DocumentViewCard;
