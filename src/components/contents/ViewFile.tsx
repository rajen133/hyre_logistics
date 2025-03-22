import React, { useEffect, useMemo, useState } from "react";
import { Image } from "antd";
import { useApiManager } from "hooks";
function ViewFile({
  name,
  className,
  style,
}: {
  name: string[];
  className?: string;
  style?: any;
}) {
  const [files, setFiles] = useState([]);
  const { getFilesHandler } = useApiManager();
  const tempName = useMemo(() => {
    return name;
  }, [name]);
  useEffect(() => {
    (async () => {
      const fileRes = await getFilesHandler(tempName);
      setFiles(fileRes);
    })();
  }, [tempName]);
  return files?.map((e, key) => {
    return (
      <Image
        style={style}
        className={className}
        key={key}
        src={URL.createObjectURL(e)}
        alt={"images"}
      />
    );
  });
}

export default ViewFile;
