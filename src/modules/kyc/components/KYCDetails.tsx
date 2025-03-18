import React from "react";
import { IKyc } from "interfaces";
import { capitalizeFirstLetter } from "utils";
import moment from "moment/moment";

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
      <div className={"grid grid-cols-2 gap-5"}>
        <NameValue
          name={"Gender"}
          value={capitalizeFirstLetter(details?.gender)}
        />
        <NameValue
          name={"Date of birth"}
          value={moment(details?.dateOfBirth).format("YYYY-MM-DD")}
        />
      </div>
      <div className={"flex flex-col gap-4"}>
        <span className={"font-bold"}>Document Details</span>
        <div className={"flex flex-col gap-5"}>
          <NameValue
            name={"Document Type"}
            value={capitalizeFirstLetter(details?.documentType)}
          />

          {/*TODO: update image*/}
          <div className={"grid grid-cols-2 gap-5"}>
            <NameValue
              name={"Document number"}
              value={details?.documentNumber}
            />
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
    </div>
  );
}

export default KycDetails;
