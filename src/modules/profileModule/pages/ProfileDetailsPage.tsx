import React, { useContext, useMemo } from "react";

import { MyButton, MyUploadFile } from "components";
import { PageTemplate } from "templates";
import { AppContext, OptionContext } from "context";
import { getIconHelper } from "utils";
import { FileExtension, IconTypeEnum, RoleTypeEnum } from "interfaces";
import { useAuthorizationHook } from "hooks";
import { useNavigate } from "react-router-dom";
import { PageLinks } from "routes";
import { Form, Formik } from "formik";

function ProfileDetailsPage() {
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const {
    optionObjects: {
      gradeOptionsObject,
      gradeLevelOptionsObject,
      houseOptionsObject,
      streamOptionsObject,
      sectionOptionsObject,
    },
  } = useContext(OptionContext);
  const navigate = useNavigate();
  const EmailIcon = getIconHelper(IconTypeEnum.EMAIL);
  const PhoneIcon = getIconHelper(IconTypeEnum.PHONE);
  const RoleIcon = getIconHelper(IconTypeEnum.KEY);
  const { checkRoleType } = useAuthorizationHook();
  const isStudent = checkRoleType(RoleTypeEnum.STUDENT);
  const isSuperAdmin = checkRoleType(RoleTypeEnum.SUPER_ADMIN);
  const onEditHandler = () => {
    if (isStudent) {
      navigate(PageLinks.student.editProfile);
    }
  };
  const hasLevel =
    gradeLevelOptionsObject?.[
      profileDetails?.entity?.current_grade_details?.level_id
    ]?.name;
  const hasStream =
    streamOptionsObject?.[
      profileDetails?.entity?.current_grade_details?.stream_id
    ]?.name;
  const hasHouse =
    houseOptionsObject?.[
      profileDetails?.entity?.current_grade_details?.house_id
    ]?.name;
  const hasRegistrationNo =
    profileDetails?.entity?.current_grade_details?.registration_no;
  const hasRollNo = profileDetails?.entity?.current_grade_details?.roll_no;
  const hasSymbolNo = profileDetails?.entity?.current_grade_details?.symbol_no;
  const haveSection = profileDetails?.entity?.current_grade_details?.section_id;

  let StudentDetails = {
    "Admitted Year": profileDetails?.entity?.admitted_year || "-",
    Grade: `${
      gradeOptionsObject?.[
        profileDetails?.entity?.current_grade_details?.grade_id
      ]?.name || "-"
    }`,
    ...(haveSection && {
      Section:
        sectionOptionsObject?.[
          profileDetails?.entity?.current_grade_details?.section_id
        ]?.name,
    }),
    ...(hasLevel && { Level: hasLevel }),
    ...(hasStream && { Stream: hasStream }),
    ...(hasHouse && { House: hasHouse }),
    ...(hasRegistrationNo && { "Registration No.": hasRegistrationNo }),
    ...(hasRollNo && { "Roll No.": hasRollNo }),
    ...(hasSymbolNo && { "Symbol No.": hasSymbolNo }),
  };

  return (
    <PageTemplate transparentBg={true} title={"Profile"}>
      <div className={"grid grid-cols-2 gap-8"}>
        <div>
          <div className={"p-5 rounded-xl bg-white shadow-sm border"}>
            <div className={"flex flex-col gap-2"}>
              <div
                className={
                  "flex flex-col items-center justify-center rounded-md bg-white"
                }
              >
                {profileDetails?.image && (
                  <img
                    alt={"profile-image"}
                    className={"h-[200px]  object-contain"}
                    src={profileDetails?.image}
                  />
                )}
                <UploadImageContainer />
              </div>
              <div className={"flex justify-between items-center"}>
                <h2 className={"font-semibold text-[18px]"}>
                  {profileDetails?.name}
                </h2>
                {isStudent && (
                  <MyButton
                    onClick={onEditHandler}
                    name={"Edit"}
                    size={"md"}
                    colorType={"white"}
                  />
                )}
              </div>
              <div className={"flex items-center gap-2"}>
                <EmailIcon className={"text-gray-500"} />
                <span>{profileDetails?.email || "-"}</span>
              </div>
              <div className={"flex items-center gap-2"}>
                <RoleIcon className={"text-gray-500"} />
                <span>{profileDetails?.role?.role || "-"}</span>
              </div>
            </div>
          </div>
        </div>
        <div className={"flex flex-col gap-5"}>
          {/*Organization details*/}
          {!isSuperAdmin && (
            <div
              className={
                "flex flex-col gap-2 bg-white shadow-sm p-3 border rounded-xl"
              }
            >
              <h2 className={"font-semibold text-[16px] text-gray-500 "}>
                Organization Information
              </h2>
              <div className={"flex items-start gap-5"}>
                <div>
                  <img
                    alt={"organization-image"}
                    src={profileDetails?.tenant?.logo}
                    className={"h-[80px] w-[80px]"}
                  />
                </div>
                <div className={"flex flex-col gap-1"}>
                  <b>{profileDetails?.tenant?.name}</b>
                  <div className={"flex items-center gap-2"}>
                    <EmailIcon className={"text-gray-500 text-[16px]"} />
                    <span>{profileDetails?.tenant?.email || "-"}</span>
                  </div>{" "}
                  <div className={"flex items-center gap-2"}>
                    <PhoneIcon className={"text-gray-500 text-[16px]"} />
                    <span>{profileDetails?.tenant?.contact_number}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
          {/*  academic details*/}
          {isStudent && (
            <div
              className={
                "flex flex-col gap-2  bg-white shadow-sm p-3 border rounded-xl"
              }
            >
              <h2 className={"font-semibold text-[16px] text-gray-500"}>
                Academic Details
              </h2>
              <div className={"flex flex-col bg-gray-50 p-3 rounded-md"}>
                {Object.keys(StudentDetails)?.map((e, key) => {
                  return (
                    <div
                      className={`grid grid-cols-3 text-[14px] ${
                        key == Object.keys(StudentDetails).length - 1
                          ? ""
                          : "border-b"
                      }  py-1`}
                      key={key}
                    >
                      <div>{e}</div>
                      <div className={"col-span-2"}>
                        {StudentDetails?.[e] || ""}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </PageTemplate>
  );
}

const UploadImageContainer = () => {
  const {
    state: { profileDetails },
    handlers: { uploadProfileImageHandler },
  } = useContext(AppContext);
  const { checkRoleType } = useAuthorizationHook();
  const isStudent = checkRoleType(RoleTypeEnum.STUDENT);
  const isStaff = checkRoleType([
    RoleTypeEnum.TEACHER,
    RoleTypeEnum.OTHER_STAFF,
  ]);
  const onSubmitHandler = async (imageUrl: string) => {
    try {
      if (!imageUrl) return;
      let payload = {
        ...(isStaff
          ? { staff_id: profileDetails?.id }
          : { student_id: profileDetails?.entity_id }),
        image: imageUrl,
      };
      await uploadProfileImageHandler(payload, {
        onSuccess(payload) {},
      });
    } catch (err) {}
  };

  if (!(isStaff || isStudent)) return <></>;

  return (
    <Formik
      initialValues={{
        image: "",
      }}
      onSubmit={() => {}}
    >
      {({ setFieldValue }) => {
        return (
          <Form>
            <MyUploadFile
              onChangeCallback={async (vl) => {
                await onSubmitHandler(vl);
                await setFieldValue("image", "");
              }}
              documentType={"upload_staff_student_profile"}
              name={"image"}
              supportedFormat={[
                FileExtension.JPG,
                FileExtension.PNG,
                FileExtension.JPEG,
              ]}
            />
          </Form>
        );
      }}
    </Formik>
  );
};

export default ProfileDetailsPage;
