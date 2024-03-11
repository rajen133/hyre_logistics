import React, { useContext } from "react";
import { IdCardInterface } from "./interfaces";
import Barcode from "react-barcode";
import { AppContext } from "context";

function IdCardTemplateHorizontal(props: Partial<IdCardInterface>) {
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const schoolName = profileDetails?.tenant?.name;
  const schoolIcon = profileDetails?.tenant.logo;
  const schoolLocation = profileDetails?.tenant.address;
  const schoolContact = profileDetails?.tenant.contact_number;
  const schoolEmail = profileDetails?.tenant.email;
  const borderColor = props?.border_color;
  const Color = props?.background_color;
  const profileImage = props?.photo;
  const studentName = props?.name;
  const currentGrade = props?.grade;
  const currentFaulty = props?.stream;
  const currentSection = props?.section;
  const student_id = props?.student_id;
  const NameValues = {
    "Roll No": props?.roll_no || "-",
    "Blood Group": props?.blood_group,
    Emergency: props?.emergency_contact,
    Address: props?.address,
    "Valid Till": props?.validity_date,
  };

  return (
    <div
      style={{
        width: "85.60mm",
        height: "53.98mm",
      }}
      className={"shadow-md rounded-md overflow-hidden"}
    >
      <div
        style={{ borderColor }}
        className={"flex items-center justify-start gap-2 border-b-2 pl-7"}
      >
        <div className={""}>
          <img
            alt={"logo"}
            src={schoolIcon}
            className={"w-full h-[30px] overflow-hidden object-contain"}
          />
        </div>
        <div className={"flex flex-col items-start col-span-2 "}>
          <b className={"text-black text-[8px] text-left font-displayBold "}>
            {schoolName}
          </b>
          {schoolLocation && (
            <span className={"text-[6px]"}>{schoolLocation}</span>
          )}
        </div>
      </div>
      <div className={"flex flex-col items-center"}>
        <div className={"grid grid-cols-3 mt-2 w-full"}>
          <div className={"col-span-1 flex flex-col items-center gap-2 "}>
            <span className={"font-displayBold text-[7px]"}>
              Student ID Card
            </span>
            <div
              className={"w-[50px] h-[50px] bg-white border-[1px] rounded-md"}
              style={{ borderColor }}
            >
              {profileImage && (
                <img
                  alt={"profile"}
                  src={profileImage}
                  className={"w-full h-full object-cover"}
                />
              )}
            </div>
            <div className={"border-t-[1px] text-[7px] border-gray-500"}>
              Principal's Signature
            </div>
          </div>
          <div className={"col-span-2 flex flex-col w-full"}>
            <div
              className={"text-[10px] uppercase font-displayBold"}
              style={{ color: Color }}
            >
              {studentName}
            </div>
            <div className={"text-[8px]"}>
              Grade : {currentGrade} {currentSection} {currentFaulty}
            </div>
            <div className={"w-full mt-1"}>
              {Object.keys(NameValues).map((e, key) => {
                return (
                  <div className={"grid grid-cols-3 text-[8px]"}>
                    <span className={"col-span-1"}>{e}</span>
                    <span className={"col-span-2"}>
                      : {NameValues[e] || "-"}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <div className={"flex justify-center items-center  mt-2"}>
        <Barcode value={student_id} marginTop={-8} height={25} fontSize={8} />
      </div>
      <div
        style={{ backgroundColor: Color, borderColor }}
        className={
          "flex items-center h-full flex-col py-1 border-t-2 text-white text-[6px]"
        }
      >
        {schoolLocation && <span className={""}>{schoolLocation}</span>}
        <span>
          {schoolContact && `Tel: ${schoolContact}`}
          {schoolEmail && ` | E-mail: ${schoolEmail}`}
        </span>
      </div>
    </div>
  );
}

export default IdCardTemplateHorizontal;
