import React, { useEffect, useMemo, useState } from "react";
import { Image } from "antd";
import { useApiManager } from "hooks";

interface ViewFileProps {
  name: string[];
  className?: string;
  wrapperClassName?: string;
  wrapperStyle?: React.CSSProperties;
  canPreview?: boolean;
  onError?: (status?: boolean) => void;
}

const DEFAULT_CLASSES = "rounded-md max-h-[120px] max-w-[120px] min-h-[120px] min-w-[120px]";

const ViewFile: React.FC<ViewFileProps> = ({
  name,
  canPreview,
  onError,
  className = DEFAULT_CLASSES,
  wrapperClassName,
  wrapperStyle,
}) => {
  const [files, setFiles] = useState<Array<Blob | string>>([]);
  const { getFilesHandler } = useApiManager();
  const fileNames = useMemo(() => name?.filter(Boolean) || [], [name]);
  const fileKey = useMemo(() => fileNames.join("|"), [fileNames]);

  useEffect(() => {
    let isActive = true;

    if (!fileKey) {
      setFiles([]);
      return;
    }

    void (async () => {
      try {
        const fileRes = (await getFilesHandler(fileNames)) as string[];
        if (isActive) {
          setFiles(fileRes);
        }
      } catch (error) {
        console.log(error);
        if (isActive) {
          typeof onError === "function" && onError(true);
          setFiles([]);
        }
      }
    })();

    return () => {
      isActive = false;
    };
    // Only refetch when the actual file key changes.
    // `getFilesHandler` identity changes across renders in the current hook setup.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fileKey]);

  if (!files.length) return null;

  return (
    <>
      {files.map((file, index) => (
        <Image
          className={className}
          wrapperClassName={wrapperClassName ?? className}
          wrapperStyle={wrapperStyle}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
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
