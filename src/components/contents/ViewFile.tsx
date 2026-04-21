import React, { useEffect, useState, useCallback } from "react";
import { Image } from "antd";
import { useApiManager } from "hooks";

interface ViewFileProps {
  name: string[];
  className?: string;
  canPreview?: boolean;
  onError?: (status?: boolean) => void;
}

const DEFAULT_CLASSES = "rounded-md max-h-[120px] max-w-[120px] min-h-[120px] min-w-[120px]";

const ViewFile: React.FC<ViewFileProps> = ({
  name,
  canPreview,
  onError,
  className = DEFAULT_CLASSES,
}) => {
  const [files, setFiles] = useState<Array<Blob | string>>([]);
  const { getFilesHandler } = useApiManager();
  const fileNames = name?.filter(Boolean) || [];
  const fileKey = fileNames.join("|");

  const fetchFiles = useCallback(
    async (fileNames: string[]) => {
      try {
        const fileRes = await getFilesHandler(fileNames);
        setFiles(fileRes);
      } catch (error) {
        console.log(error);
        typeof onError === "function" && onError(true);
        setFiles([]);
      }
    },
    [getFilesHandler, onError]
  );

  useEffect(() => {
    if (fileKey) {
      fetchFiles(fileNames);
    } else {
      setFiles([]);
    }
  }, [fetchFiles, fileKey]);

  if (!files.length) return null;

  return (
    <>
      {files.map((file, index) => (
        <Image
          className={className}
          key={`file-${index}`}
          src={typeof file === "string" ? file : URL.createObjectURL(file)}
          alt={`file-preview-${index}`}
          preview={canPreview}
        />
      ))}
    </>
  );
};

export default React.memo(ViewFile);
