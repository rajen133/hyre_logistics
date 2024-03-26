import React from "react";
import DocViewer, {
  CSVRenderer,
  MSDocRenderer,
  PDFRenderer,
  IHeaderOverride,
} from "@cyntler/react-doc-viewer";
import { getAuthToken, getFileDetails, getIconHelper } from "utils";
import { IconTypeEnum } from "interfaces";
import { IMAGE_EXTENSION } from "configs";

interface PropsInterface {
  file: string;
  file_name?: string;
  closeHandler(): any;
}
function ViewFileComponent({ file, closeHandler, file_name }: PropsInterface) {
  const BackIcon = getIconHelper(IconTypeEnum.LEFT_ARROW);
  const FILE_PATH = file.replace("/file", "/file/api/v1/files");
  const { extension } = getFileDetails(file);

  const isTypeImage = IMAGE_EXTENSION.includes(`.${extension}`);

  const headers = {
    authorization: getAuthToken(),
    "Content-Type": "application/json",
    Accept: "application/json",
  };
  const MyHeader = () => {
    return (
      <>
        <div
          className={"flex items-center gap-2 cursor-pointer  pl-5 pt-2"}
          onClick={() => closeHandler()}
        >
          <BackIcon className={"text-[30px]"} />
          <span className={"font-displaySemiBold"}>
            {file_name || "Preview File"}
          </span>
        </div>
      </>
    );
  };
  return (
    <div
      className={"fixed w-[100vw] h-[100vh] left-0 top-0 bg-white z-[10000]"}
    >
      {isTypeImage ? (
        <div className={"flex flex-col gap-2"}>
          <MyHeader />
          <div className={"flex items-center justify-center"}>
            <img
              alt={"view"}
              src={file}
              className={"object-contain w-[500px] h-[500px]"}
            />
          </div>
        </div>
      ) : (
        <DocViewer
          prefetchMethod="GET"
          requestHeaders={headers}
          documents={[
            {
              uri: FILE_PATH,
              fileName: "Hero",
            },
          ]}
          pluginRenderers={[CSVRenderer, MSDocRenderer, PDFRenderer]}
          style={{ height: "100%" }}
          config={{
            header: {
              overrideComponent: MyHeader,
            },
            pdfVerticalScrollByDefault: true,
          }}
        />
      )}
    </div>
  );
}

export default ViewFileComponent;
