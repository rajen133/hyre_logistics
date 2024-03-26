import React from "react";
import DocViewer, {
  CSVRenderer,
  MSDocRenderer,
  PDFRenderer,
  IHeaderOverride,
} from "@cyntler/react-doc-viewer";
import { getAuthToken, getIconHelper } from "utils";
import { IconTypeEnum } from "interfaces";

interface PropsInterface {
  file: string;
  file_name?: string;
  closeHandler(): any;
}
function ViewFileComponent({ file, closeHandler, file_name }: PropsInterface) {
  const BackIcon = getIconHelper(IconTypeEnum.LEFT_ARROW);
  const FILE_PATH = file.replace("/file", "/file/api/v1/files");

  const headers = {
    authorization: getAuthToken(),
    "Content-Type": "application/json",
    Accept: "application/json",
  };
  const MyHeader: IHeaderOverride = (state, previousDocument, nextDocument) => {
    if (!state.currentDocument || state.config?.header?.disableFileName) {
      return null;
    }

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
    <div className={"fixed w-[100vw] h-[100vh] left-0 top-0 bg-white"}>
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
    </div>
  );
}

export default ViewFileComponent;
