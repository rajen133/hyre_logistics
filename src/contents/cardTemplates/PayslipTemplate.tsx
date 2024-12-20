import React, { useContext } from "react";
import { AppContext, OptionContext } from "context";
import { PayslipInterface } from "interfaces";
import {
  capitalizeAfterSpace,
  commaSeparator,
  DecodeFiscalMonthValue,
  getFullNameHandler,
} from "utils";

interface propsInterface {
  details: PayslipInterface;
}
function PayslipTemplate({ details }: propsInterface) {
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const {
    optionObjects: { fiscalYearOptionsObject, bankOptionsObject },
  } = useContext(OptionContext);
  const CompanyDetails = {
    name: profileDetails?.tenant?.name,
    address: profileDetails?.tenant?.address || "",
    logo: profileDetails?.tenant?.logo || "",
  };
  const PayslipDate = `${DecodeFiscalMonthValue[details?.month] || ""} ${
    fiscalYearOptionsObject?.[details?.year_id]?.name || ""
  }`;
  const EmployeeDetails = {
    "Employee Name": getFullNameHandler(details?.detail?.staff_detail),
    "Date of joining": details?.detail?.staff_detail?.date_of_joining,
    Designation: details?.detail?.staff_detail?.position,
    "Account No.": details?.detail?.staff_detail?.account_no,
    "Bank/Cash": "",
    Bank: bankOptionsObject?.[details?.detail?.staff_detail?.bank_id]?.name,
  };

  const Earnings: { label: string; amount: number }[] = [
    ...Object.keys(details?.detail?.payroll_detail?.details)?.map((e) => {
      return {
        label: capitalizeAfterSpace(e),
        amount: details?.detail?.payroll_detail?.details?.[e]?.earned || 0,
      };
    }),
  ];
  const Deductions: { label: string; amount: number }[] = [
    ...Object.keys(details?.detail?.payroll_detail?.deduction)?.map((e) => {
      return {
        label: capitalizeAfterSpace(e),
        amount: details?.detail?.payroll_detail?.deduction?.[e]?.earned || 0,
      };
    }),
  ];
  const TotalEarning = details?.detail?.payroll_detail?.total_earned_amount;
  const TotalDeduction =
    details?.detail?.payroll_detail?.total_deduction_for_this_month;
  const NetSalary = TotalEarning - TotalDeduction;

  const MaxRows = Math.max(Earnings.length, Deductions.length) || 1;
  return (
    <div className={"flex flex-col  border border-black text-[14px]"}>
      {/*  company details*/}
      <div
        className={
          "flex items-start justify-between border-b border-black min-h-[80px] px-2 py-3"
        }
      >
        <div className={"w-[80px] h-[80px]"}>
          <img
            className={"h-full w-full  object-contain"}
            src={CompanyDetails?.logo}
            alt={"company"}
          />
        </div>
        <div className={"flex flex-col gap-1 text-center"}>
          <span className={"font-displaySemiBold text-[21px]"}>
            {CompanyDetails?.name || ""}
          </span>
          <span>{CompanyDetails?.address || ""}</span>
          <span>
            Pay slip for{" "}
            <span className={"font-displaySemiBold"}>{PayslipDate}</span>
          </span>
        </div>
        <div></div>
      </div>
      {/*  employee details*/}
      <div
        className={
          "grid grid-cols-2 grid-rows-3 border-b border-black px-2 py-3"
        }
      >
        {Object?.keys(EmployeeDetails)?.map((e, key) => {
          return (
            <div key={key} className={"grid grid-cols-[122px_auto] gap-2"}>
              <div className={"flex items-center justify-between"}>
                <div className={"text-left"}>{e}</div>
                <div>:</div>
              </div>
              <span>{EmployeeDetails?.[e]}</span>
            </div>
          );
        })}
      </div>
      {/*earning and deduction*/}
      <div className={"mt-[30px]"}>
        <table className={"table w-full border-t border-black"}>
          <thead className={"border-b border-collapse border-black  h-[30px]"}>
            <th
              className={"border-r border-black font-displayBold"}
              colSpan={2}
            >
              Earnings
            </th>
            <th className={"font-displayBold"} colSpan={2}>
              Deductions
            </th>
          </thead>
          <tbody>
            {new Array(MaxRows).fill(" ").map((e, key) => {
              const earningRow = Earnings?.[key];
              const deductionRow = Deductions?.[key];

              return (
                <tr
                  key={key}
                  className={" border-b border-black h-[30px] border-collapse"}
                >
                  <td className={"border-r border-black pl-2"}>
                    {earningRow?.label}
                  </td>
                  <td className={"border-r border-black pl-2"}>
                    {earningRow && "Rs."} {commaSeparator(earningRow?.amount)}
                  </td>
                  <td className={"border-r border-black pl-2"}>
                    {deductionRow?.label}
                  </td>
                  <td className={"pl-2"}>
                    {deductionRow && "Rs."}{" "}
                    {commaSeparator(deductionRow?.amount)}
                  </td>
                </tr>
              );
            })}
            <tr
              className={
                " border-b border-black h-[30px] border-collapse font-displaySemiBold"
              }
            >
              <td className={"border-r border-black  text-center"}>
                Total Earning
              </td>
              <td className={"border-r border-black pl-2"}>
                Rs. {commaSeparator(TotalEarning)}
              </td>
              <td className={"border-r border-black  text-center"}>
                Total Deduction
              </td>
              <td className={"pl-2"}>Rs. {commaSeparator(TotalDeduction)}</td>
            </tr>
            <tr
              className={
                " h-[30px] border-collapse border-b border-black font-displaySemiBold"
              }
            >
              <td
                colSpan={3}
                className={" border-r border-black text-right pr-2"}
              >
                Net Salary
              </td>
              <td className={"pl-2"}>Rs. {commaSeparator(NetSalary)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/*  signature*/}
      <div className={"flex justify-end w-full"}>
        <div className={"flex flex-col items-center py-2 pr-3"}>
          <span>Verified By</span>
          <div
            className={"w-[150px] h-[20px] border-b border-black border-dotted"}
          ></div>
          <span>Accountant</span>
        </div>
      </div>
      <p></p>
    </div>
  );
}

export default PayslipTemplate;
