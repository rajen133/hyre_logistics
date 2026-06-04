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
  fallback?: React.ReactNode;
}

const DEFAULT_CLASSES = "rounded-md max-h-[120px] max-w-[120px] min-h-[120px] min-w-[120px]";
const filePreviewCache = new Map<string, Array<Blob | string>>();
const filePreviewRequestCache = new Map<string, Promise<Array<Blob | string>>>();

const ViewFile: React.FC<ViewFileProps> = ({
  name,
  canPreview,
  onError,
  className = DEFAULT_CLASSES,
  wrapperClassName,
  wrapperStyle,
  fallback,
}) => {
  const fileNames = useMemo(() => name?.filter(Boolean) || [], [name]);
  const fileKey = useMemo(() => fileNames.join("|"), [fileNames]);
  const [files, setFiles] = useState<Array<Blob | string>>(() => {
    return fileKey ? filePreviewCache.get(fileKey) || [] : [];
  });
  const [hasRenderError, setHasRenderError] = useState(false);
  const { getFilesHandler } = useApiManager();

  useEffect(() => {
    let isActive = true;
    setHasRenderError(false);

    if (!fileKey) {
      setFiles([]);
      return;
    }

    const cachedFiles = filePreviewCache.get(fileKey);
    if (cachedFiles?.length) {
      setFiles(cachedFiles);
      return;
    }

    void (async () => {
      try {
        const pendingRequest = filePreviewRequestCache.get(fileKey) || getFilesHandler(fileNames);
        filePreviewRequestCache.set(fileKey, pendingRequest);
        const fileRes = await pendingRequest;
        filePreviewCache.set(fileKey, fileRes);
        filePreviewRequestCache.delete(fileKey);
        if (isActive) {
          setFiles(fileRes);
        }
      } catch (error) {
        console.log("Error:", error);
        filePreviewRequestCache.delete(fileKey);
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

  if (!files.length || hasRenderError) return fallback ? <>{fallback}</> : null;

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
          onError={() => {
            setHasRenderError(true);
            typeof onError === "function" && onError(true);
            return false;
          }}
        />
      ))}
    </>
  );
};

export default React.memo(ViewFile);
