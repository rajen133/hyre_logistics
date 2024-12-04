import React, { useContext } from "react";
import secrets from "secrets";
import { MyButton, MyUploadFile } from "components";
import { FileExtension, IconTypeEnum } from "interfaces";
import { PageTemplate } from "templates";
import { Form, Formik } from "formik";
import { AppContext } from "context";
import { downloadFileHandler } from "utils";

import { ResultDataContext } from "../context";

function ImportStudentDetailsPage() {
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const {
    handlers: { importResultHandler },
  } = useContext(ResultDataContext);
  const submitHandler = (values) => {
    importResultHandler(values);
  };
  const downloadLinkHandler = () => {
    const fileURL = secrets.RESULT_FILE_TEMPLATE;
    if (!fileURL) return;
    downloadFileHandler(fileURL, "result-file-template");
  };
  return (
    <PageTemplate
      title={"Import Result"}
      breadcrumb={[
        {
          name: "Result",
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

export default ImportStudentDetailsPage;
