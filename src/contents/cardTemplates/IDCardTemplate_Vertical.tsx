import React, { useContext } from "react";
import { IdCardInterface } from "./interfaces";
import Barcode from "react-barcode";
import { AppContext } from "context";

function IdCardTemplateVertical(props: Partial<IdCardInterface>) {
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
        height: "85.60mm",
        width: "53.98mm",
      }}
      className={"shadow-md rounded-md overflow-hidden "}
    >
      <div
        style={{ borderColor }}
        className={"flex flex-col items-center justify-start border-b-2"}
      >
        <img
          alt={"logo"}
          src={schoolIcon}
          className={"w-full h-[30px] overflow-hidden object-contain"}
        />
        <div className={"flex flex-col items-start col-span-2 text-[9px]"}>
          <b
            className={
              "text-black text-[8px] uppercase font-displayBold text-center px-1"
            }
          >
            {schoolName}
          </b>
        </div>
      </div>
      <div className={"relative min-h-[95px] overflow-hidden"}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
          height={"80px"}
          className={"border-t-[1px]"}
          style={{ borderColor }}
        >
          <path fill={Color} d="M0,288L1440,96L1440,0L0,0Z"></path>
        </svg>
        <div
          className={
            "absolute top-0 w-full flex flex-col gap-2 items-center text-center pt-1"
          }
        >
          <b className={"uppercase font-displayBold text-[8px] text-white"}>
            Student ID Card
          </b>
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
      </div>
      <div className={"flex flex-col items-center gap-1"}>
        <div className={"flex items-center flex-col gap-0 text-center"}>
          <div
            className={"text-[10px] uppercase font-displayBold"}
            style={{ color: Color }}
          >
            {studentName}
          </div>
          <div className={"text-[8px]"}>
            Grade: {currentGrade} {currentSection} {currentFaulty}
          </div>
        </div>
        <div className={"px-5 w-full"}>
          {Object.keys(NameValues).map((e, key) => {
            return (
              <div className={"grid grid-cols-3 text-[8px]"}>
                <span className={"col-span-1"}>{e}</span>
                <span className={"col-span-2"}>: {NameValues[e] || "-"}</span>
              </div>
            );
          })}
        </div>
        <div className={"flex items-center px-5 "}>
          <Barcode
            value={student_id}
            marginTop={-10}
            height={30}
            fontSize={8}
          />
        </div>
      </div>
      <div
        style={{ backgroundColor: Color, borderColor }}
        className={
          "flex items-center h-full flex-col py-1 border-t-2 text-white text-[6px]"
        }
      >
        {schoolLocation && <span className={""}>{schoolLocation}</span>}
        {schoolContact && <span>Tel: {schoolContact}</span>}
        {schoolEmail && <span>E-mail: {schoolEmail}</span>}
      </div>
    </div>
  );
}

export default IdCardTemplateVertical;
