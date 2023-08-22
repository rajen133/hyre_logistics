import React from "react";
import { getIconHelper, getImageFileDetails, downloadFileHandler } from "utils";
import { IconTypeEnum } from "interfaces";

interface PropsInterface {
  filePath: string;
  canDownload?: boolean;
  deleteHandler?();
  isImageView?: boolean;
}
function DocumentViewCard({
  filePath,
  canDownload,
  deleteHandler,
  isImageView,
}: PropsInterface) {
  const { isImage, extension, name } = getImageFileDetails(filePath);
  const FileIcon = getIconHelper(IconTypeEnum.FILE);
  const DownloadIcon = getIconHelper(IconTypeEnum.DOWNLOAD);
  const DeleteIcon = getIconHelper(IconTypeEnum.DELETE);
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
    <div
      className={
        "flex w-full justify-between items-center border-2 border-gray-100 p-2 rounded-md  cursor-pointer"
      }
    >
      <div className={"flex items-center gap-3"}>
        <div
          className={
            "flex items-center justify-center bg-blue-100 rounded-md w-[40px] h-[40px] p-1"
          }
        >
          {isImage ? (
            <img
              src={filePath}
              alt={"upload-image"}
              className={"w-full h-full object-contain "}
            />
          ) : (
            <FileIcon
              data-testid={"document_view_file_icon"}
              className={"text-[22px] text-blue-500"}
            />
          )}
        </div>
        <div className={"flex flex-col text-[14px]"}>
          <span className={"font-displaySemiBold w-[200px] truncate"}>
            {name}
          </span>
          <span className={" text-gray-500 uppercase"}>{extension}</span>
        </div>
      </div>
      <div className={"flex gap-2 h-full"}>
        {canDownload && filePath && (
          <div
            data-testid={"document_view_download_icon"}
            onClick={() => downloadFileHandler(filePath, name)}
            className={
              "flex items-center justify-center h-full w-[40px] bg-gray-100 rounded-md text-gray-500 "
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
              "flex items-center justify-center h-full w-[40px] bg-red-100 rounded-md text-red-500 text-[18px]"
            }
          >
            <DeleteIcon />
          </div>
        )}
      </div>
    </div>
  );
}

export default DocumentViewCard;
