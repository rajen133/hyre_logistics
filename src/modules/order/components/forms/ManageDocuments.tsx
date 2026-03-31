import React, { useState } from "react";
import { useFormikContext } from "formik";

import { MyButton, MyModal } from "components";
import { AppIconType, IUserPackageOrderPayload } from "interfaces";
import { getIconsHandler } from "utils";

// import { DocumentsValidationSchema } from "../../formikValues";
import { FITDocuments } from "./FITDocuments";

export function ManageDocuments() {
  // const { values } = useFormikContext<IUserPackageOrderPayload>();
  // const isFilled = values?.documents?.length > 0;
  // const [isOpen, setOpen] = useState(false);
  // const EditIcon = getIconsHandler(AppIconType.EDIT);
  // const documents = values?.documents;

  // const onSubmit = async () => {
  //   try {
  //     await DocumentsValidationSchema.validate(
  //       { documents },
  //       {
  //         abortEarly: false,
  //       }
  //     );
  //     setOpen(false);
  //   } catch {
  //     return;
  //   }
  // };

  return (
    <>
      {/* {isFilled ? (
        <div className={"flex flex-col bg-ash-100 p-2 rounded-md text-sm text-gray-500"}>
          <div className={"flex items-center justify-between"}>
            <span className={"text-black text-[16px]"}>Documents Uploaded</span>
            <EditIcon className={"cursor-pointer text-sm"} onClick={() => setOpen(true)} />
          </div>
          <ul className={"list-disc pl-5"}>
            {documents?.map((doc, index) => <li key={index}>{doc.name}</li>)}
          </ul>
        </div>
      ) : (
        <MyButton
          onClick={() => setOpen(true)}
          iconType={AppIconType.ADD}
          variant={"text"}
          color={"blue"}
          name={"Add new document"}
        />
      )}
      {isOpen && (
        <MyModal title={"Documents/Attachment"} onCancel={() => setOpen(false)}>
          <div className={"flex flex-col gap-4"}>
            <FITDocuments />
            <MyButton name={"Submit"} color={"default"} onClick={() => void onSubmit()} />
          </div>
        </MyModal>
      )} */}
    </>
  );
}
