import React, { useContext } from "react";

import { MyButton, MyUploadFile } from "components";
import { FileExtension, IconTypeEnum } from "interfaces";
import { PageTemplate } from "templates";
import { Form, Formik } from "formik";
import { AppContext } from "context";
import { downloadFileHandler } from "utils";
import secrets from "secrets";

import { BookDataContext } from "../context";

function ImportBookPage() {
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const {
    handlers: { importBookHandler },
  } = useContext(BookDataContext);
  const submitHandler = (values) => {
    importBookHandler(values, {
      onError() {},
      onSuccess() {},
    });
  };
  const downloadLinkHandler = () => {
    const fileURL = secrets.BOOK_FILE_TEMPLATE;
    if (!fileURL) return;
    downloadFileHandler(fileURL, "book-file-template");
  };
  return (
    <PageTemplate
      title={"Import Book"}
      breadcrumb={[
        {
          name: "Library",
        },
        {
          name: "Import",
        },
      ]}
    >
      <div className={"flex flex-col gap-5 relative"}>
        <div className={"absolute top-0  right-2"}>
          <MyButton
            size={"md"}
            colorType={"primary"}
            iconType={IconTypeEnum.DOWNLOAD}
            name={"Download File Template"}
            onClick={downloadLinkHandler}
          />
        </div>
        <Formik
          initialValues={{ file: "", number: profileDetails?.tenant?.number }}
          onSubmit={submitHandler}
        >
          {({ values }) => {
            return (
              <Form className={"flex flex-col gap-2 "}>
                <div className={"grid grid-cols-3"}>
                  <MyUploadFile
                    supportedFormat={[FileExtension.XLSX]}
                    accept={".xlsx"}
                    label={"File"}
                    documentType={"document"}
                    name={"file"}
                  />
                  <div></div>
                </div>
                {values?.file && (
                  <div>
                    <MyButton
                      iconType={IconTypeEnum.UPLOAD}
                      name={"Import"}
                      type={"submit"}
                    />
                  </div>
                )}
              </Form>
            );
          }}
        </Formik>
      </div>
    </PageTemplate>
  );
}

export default ImportBookPage;
