import React, { useContext, useEffect } from "react";
import { Outlet, useParams } from "react-router-dom";
import { PageTemplate } from "templates";
import { IconTypeEnum, ParamsStringEnum } from "interfaces";
import { TabComponent } from "components";

import { getIconHelper } from "utils";
import { PageLinks } from "routes";

import { StaffContext } from "../context";
import { OptionContext } from "context";

function StaffDetails() {
  const params = useParams<ParamsStringEnum>();
  const id = params.id;
  const {
    staffDetails,
    handlers: { getStaffDetailsHandler },
  } = useContext(StaffContext);
  const {
    optionObjects: { informationOptionsObject },
  } = useContext(OptionContext);

  const PhoneIcon = getIconHelper(IconTypeEnum.PHONE);
  const UserIcon = getIconHelper(IconTypeEnum.USER);
  const RelationIcon = getIconHelper(IconTypeEnum.RELATION);
  useEffect(() => {
    if (id) {
      getStaffDetailsHandler(id);
    }
  }, [id]);
  const tabs = [
    {
      title: "Personal Information",
      pathName: "",
    },
    {
      title: "Professional Information",
      pathName: "professional",
    },
    {
      title: "Qualification and Training",
      pathName: "qualification",
    },
    {
      title: "Experience",
      pathName: "experience",
    },
    {
      title: "Health and Emergency Information",
      pathName: "health",
    },
    {
      title: "Documents",
      pathName: "document",
    },
  ];
  return (
    <PageTemplate
      title={"Staff"}
      haveBackPath={{
        path: PageLinks.staff.viewStaff,
        name: "Staff Page",
      }}
      breadcrumb={[
        {
          name: "Staff",
        },
        {
          name: "Profile",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <div className={"flex justify-between"}>
          {/*student card*/}
          <div>
            <div
              className={
                "flex  gap-4 bg-white p-3 border-2border-gray-100 rounded-md min-w-[450px]"
              }
            >
              <div className={"flex flex-col gap-2 items-center"}>
                {staffDetails?.image ? (
                  <img
                    src={staffDetails?.image}
                    className={
                      "flex items-center justify-center w-[90px] h-[90px]  object-cover bg-gray-50  rounded-md"
                    }
                  />
                ) : (
                  <div
                    className={
                      "flex items-center justify-center w-[90px] h-[90px] bg-primary text-white rounded-md"
                    }
                  >
                    <b className={"text-[26px]"}>
                      {staffDetails?.first_name?.charAt(0)}{" "}
                      {staffDetails?.last_name?.charAt(0)}
                    </b>
                  </div>
                )}
              </div>
              <div
                className={
                  "flex flex-col items-start gap-3 text-[14px] text-primary"
                }
              >
                <div className={"flex items-center gap-2"}>
                  <b className={"text-[18px] "}>
                    {staffDetails?.first_name} {staffDetails?.middle_name}{" "}
                    {staffDetails?.last_name}
                  </b>
                  <b className={"text-[12px]"}>
                    ({staffDetails?.name_in_nepali})
                  </b>
                </div>
                <div
                  className={
                    "text-[12px] cursor-pointer bg-blue-500 p-1 px-3 rounded-full text-white"
                  }
                >
                  {
                    informationOptionsObject[staffDetails?.staff_type_id]
                      ?.sub_category
                  }
                </div>
              </div>
            </div>
          </div>
          {/*emergency */}
          <div>
            <div
              className={
                "flex flex-col gap-1 bg-gray-50 rounded-md p-2 px-3 min-w-[350px] text-[14px]  "
              }
            >
              <b className={"pb-1 text-red-500"}>Emergency Contact</b>
              <div className={"flex items-center gap-2"}>
                <UserIcon />
                <span>{staffDetails?.emergency_contact_person_name}</span>{" "}
              </div>
              <div className={"flex items-center gap-2"}>
                <PhoneIcon />
                <span>{staffDetails?.emergency_contact_person_contact_no}</span>
              </div>
              <div className={"flex items-center gap-2"}>
                <RelationIcon />
                <span>{staffDetails?.emergency_contact_person_relation}</span>
              </div>
              {/*<div className={"flex items-center gap-2"}>*/}
              {/*  <BloodIcon />*/}
              {/*  <span>{staffDetails?.blood_group}</span>*/}
              {/*</div>*/}
            </div>
          </div>
        </div>

        <TabComponent tabs={tabs} />
        <Outlet />
      </div>
    </PageTemplate>
  );
}

export default StaffDetails;
