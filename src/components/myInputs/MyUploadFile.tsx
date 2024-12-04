import React, { useContext } from "react";
import { useField } from "formik";

import { AppContext } from "context";
import { apiUrl, getIconHelper } from "utils";
import { Api } from "services";

import { MyUploadDocumentInterface } from "./inputs.interface";
import { IconTypeEnum } from "interfaces";
import { DocumentViewCard } from "components";

export default function MyUploadFile({
  documentType = "document",
  inputSize,
  isRequired,
  uploadInputLabel,
  supportedFormat,
  onChangeCallback,
  ...props
}: MyUploadDocumentInterface) {
  const [field, meta, helpers] = useField(props);
  const { postFormApi, postApi } = Api();

  const { handlers } = useContext(AppContext);
  const UploadIcon = getIconHelper(IconTypeEnum.UPLOAD);
  let isError = meta.touched && typeof meta?.error === "string";
  const isMultiple = Array.isArray(field.value);
  const changeHandler = async (e) => {
    try {
      handlers?.setLoadingState(true);
      let file = e?.target?.files[0];
      const fileExtension = file?.name?.split(".")?.pop()?.toLowerCase();
      if (
        supportedFormat?.length > 0 &&
        !supportedFormat?.includes(fileExtension)
      ) {
        handlers?.setErrorState(
          true,
          `Please select a valid file (${supportedFormat?.join(", ")})`,
        );
        helpers?.setTouched(true);
        return;
      }
      const bodyFormData = new FormData();
      bodyFormData.append("file", file);
      let res: any = await postFormApi(
        apiUrl.file.post_uploadFile,
        bodyFormData,
      );
      if (isMultiple) {
        let value = [...field.value, res?.file_url];
        helpers?.setValue(value);
      } else {
        helpers?.setValue(res?.file_url);
      }
      if (typeof onChangeCallback == "function") {
        onChangeCallback(res?.file_url);
      }
    } catch (error) {
      handlers.setErrorState(true, error?.message || "Something went wrong");
    } finally {
      handlers?.setLoadingState(false);
    }
  };

  const removeFileHandler = async (index: number) => {
    let fileName: string;
    if (typeof field?.value === "string") {
      helpers?.setValue("");
      fileName = field?.value;
    } else {
      let value = [...field.value];
      fileName = value?.[index];
      value.splice(index, 1);
      helpers?.setValue(value);
    }
    if (fileName) {
      await postApi(apiUrl.file.post_deleteFile, {
        file: fileName,
      });
    }
  };

  return (
    <div className="flex flex-col  gap-2">
      {props?.label && (
        <label
          className={`input_label  ${
            inputSize === "sm"
              ? "text-[12px]"
              : inputSize === "md"
                ? "text-[14px]"
                : "text-[16px]"
          }`}
        >
          {props?.label}
          {isRequired && <span className={"text-red-500 "}>*</span>}
        </label>
      )}
      {(isMultiple || !field.value) && (
        <div className="flex flex-col flex-1  cursor-pointer">
          {(isMultiple || !field.value) && (
            <label>
              {!isMultiple && documentType === "image" ? (
                <div
                  className={
                    "flex flex-1 items-center justify-center border-2 border-blue-400  w-[160px] h-[160px]  cursor-pointer"
                  }
                >
                  <div
                    className={
                      "flex items-center justify-center flex-col gap-2"
                    }
                  >
                    <div className={"bg-blue-100 p-3 rounded-full"}>
                      <UploadIcon className={"text-blue-500 text-[32px]"} />
                    </div>
                    <span className={"text-[14px] text-blue-400 text-center"}>
                      {uploadInputLabel}
                    </span>
                  </div>
                </div>
              ) : documentType == "upload_staff_student_profile" ? (
                <span className={"cursor-pointer text-blue-600 text-[14px]"}>
                  Change profile image
                </span>
              ) : (
                <div
                  className={`flex items-center justify-center gap-2 hover:border-blue-500 ${
                    isError && "border-red-500"
                  } text-gray-500 cursor-pointer border-dotted border-2 p-2 rounded-md`}
                >
                  <UploadIcon className={"text-[22px]"} />
                  <b
                    className={` ${
                      inputSize === "sm"
                        ? "text-[12px]"
                        : inputSize === "md"
                          ? "text-[14px]"
                          : "text-[16px]"
                    }`}
                  >
                    Browse files to attach
                  </b>
                </div>
              )}

              <input
                className="hidden"
                type="file"
                accept={props?.accept}
                name={field.name}
                onChange={changeHandler}
              />
            </label>
          )}
          {isError && meta?.error?.trim() && (
            <span
              className={`input_textError ${
                inputSize === "sm"
                  ? "text-[12px]"
                  : inputSize === "md"
                    ? "text-[14px]"
                    : "text-[16px]"
              } `}
            >
              * {meta.error}
            </span>
          )}
        </div>
      )}
      {/*selected doc*/}
      {documentType !== "upload_staff_student_profile" && (
        <div className="flex flex-1 flex-col gap-2 ">
          {isMultiple
            ? field?.value?.length > 0 && (
                <>
                  {field?.value?.map((e: string, key: number) => {
                    return (
                      <DocumentViewCard
                        isImageView={documentType === "image"}
                        key={key}
                        deleteHandler={() => removeFileHandler(key)}
                        filePath={e}
                      />
                    );
                  })}
                </>
              )
            : field.value && (
                <DocumentViewCard
                  isImageView={documentType === "image"}
                  deleteHandler={() => removeFileHandler(0)}
                  filePath={meta.value}
                  key={0}
                />
              )}
        </div>
      )}
    </div>
  );
}
