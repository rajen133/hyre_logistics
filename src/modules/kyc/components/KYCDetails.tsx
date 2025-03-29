import React from "react";
import { IKyc } from "interfaces";
import { capitalizeFirstLetter } from "utils";
import moment from "moment/moment";
import { ViewFile } from "components";

function KycDetails({ details }: { details: IKyc }) {
  const NameValue = ({ name, value }) => {
    return (
      <div className={"flex flex-col gap-2"}>
        <span className={"text-sm text-gray-500"}>{name}</span>
        <span>{value}</span>
      </div>
    );
  };
  return (
    <div className={"flex flex-col gap-5"}>
      <div className={"grid grid-cols-2 gap-5 items-center"}>
        <div className={"flex flex-col gap-5"}>
          <NameValue name={"Name"} value={details?.legalName} />
          <NameValue
            name={"Gender"}
            value={capitalizeFirstLetter(details?.gender)}
          />
        </div>
        <NameValue
          name={"Profile Image"}
          value={
            <ViewFile
              name={[details?.displayPicture]}
              className={"max-w-[120px] max-h-[120px] rounded-lg"}
            />
          }
        />
      </div>{" "}
      <div className={"flex flex-col gap-4"}>
        <span className={"font-bold"}>Document Details</span>
        <div className={"grid sm:grid-cols-2 grid-cols-1 gap-5"}>
          <div
            className={"grid sm:grid-cols-2  sm:col-span-2 col-span-1 gap-5"}
          >
            <NameValue
              name={"Document Type"}
              value={capitalizeFirstLetter(details?.documentType)}
            />
            <NameValue
              name={"Date of birth"}
              value={moment(details?.dateOfBirth).format("YYYY-MM-DD")}
            />
          </div>
          <NameValue
            name={"Front"}
            value={
              <ViewFile
                className={"max-w-[120px] max-h-[120px] rounded-lg"}
                name={[details?.frontImage]}
              />
            }
          />
          <NameValue
            name={"Back"}
            value={<ViewFile name={[details?.backImage]} />}
          />
          <NameValue name={"Document number"} value={details?.documentNumber} />
          <NameValue name={"Issued place"} value={details?.issuedPlace} />
          <NameValue
            name={"Issued date"}
            value={moment(details?.issuedDate).format("YYYY-MM-DD")}
          />
          <NameValue
            name={"Expiry date"}
            value={moment(details?.expiryDate).format("YYYY-MM-DD")}
          />
        </div>
      </div>
    </div>
  );
}

export default KycDetails;
