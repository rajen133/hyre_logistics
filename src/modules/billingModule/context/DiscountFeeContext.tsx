import React, { createContext, useContext, useState } from "react";

import { Api } from "services";

import { apiUrl, FiscalMonthConstant } from "utils";
import { AppContext } from "context";
import { useConfirmHook } from "hooks";
import {
  FiscalMonthEnum,
  GradeFeeInterface,
  GradeGroupFormFieldInterface,
  HandlerCallbackInterface,
  StudentBillDiscountInterface,
} from "interfaces";
import { GradeFeeAlongWithDiscountInterface } from "../interfaces";

interface ContextInterface {
  getStudentFeeAlongWithDiscountHandler(
    f_year_id: string,
    student_id: string,
    months: FiscalMonthEnum[],
    gradeDetails: Partial<GradeGroupFormFieldInterface>,
  ): Promise<GradeFeeAlongWithDiscountInterface[]>;
  studentDiscountHandler(values: any, callback: HandlerCallbackInterface): any;
}

export const DiscountFeeContext = createContext<ContextInterface>({
  async getStudentFeeAlongWithDiscountHandler(
    f_year_id: string,
    student_id: string,
    months: FiscalMonthEnum[],
    gradeDetails: GradeGroupFormFieldInterface,
  ) {
    return [];
  },
  studentDiscountHandler(value, callback) {},
});

const DataContextProvider = ({ children }) => {
  const { postApi, getApi, putApi, deleteApi } = Api();
  const { confirm } = useConfirmHook();
  const {
    handlers: { setSuccessState, setErrorState, setLoadingState },
  } = useContext(AppContext);

  const getStudentFeeAlongWithDiscountHandler = async (
    f_year_id: string,
    student_id: string,
    months: FiscalMonthEnum[],
    gradeDetails: GradeGroupFormFieldInterface,
  ) => {
    try {
      let discountRes = await getApi(apiUrl.student_discount.get_lists, {
        year: f_year_id,
        students: student_id,
        months: months?.join(","),
      });
      const feeRes = await getApi(apiUrl.grade_fee.get_lists, {
        year_id: gradeDetails?.year_id,
        grades: gradeDetails?.grade_id,
        streams: gradeDetails?.stream_id,
        levels: gradeDetails?.level_id,
      });

      const feeList: GradeFeeInterface[] = feeRes?.data;
      const discountList: StudentBillDiscountInterface[] = discountRes?.data;
      let res: Partial<GradeFeeAlongWithDiscountInterface[]> = [];

      months?.forEach((current_month) => {
        let thisMonthFee: GradeFeeInterface[] = [];
        const thisMonthDiscountFee: StudentBillDiscountInterface[] =
          discountList?.filter(
            (e) => e?.month == current_month && e?.year_id == f_year_id,
          );
        feeList?.forEach((fee) => {
          if (
            fee?.is_recurring ||
            fee?.months?.some((e) => e == current_month)
          ) {
            thisMonthFee.push(fee);
          }
        });

        thisMonthFee = thisMonthFee?.map((fee) => {
          const discountData = thisMonthDiscountFee?.find((discount) => {
            return discount?.fee_category_id === fee?.fee_category_id;
          });
          if (discountData) {
            return {
              ...fee,
              discount: discountData,
            };
          }
          return {
            ...fee,
          };
        });

        res.push({
          month: current_month,
          fees: thisMonthFee,
        });
      });
      return res;
    } catch (err) {
      setErrorState(true, err?.message);
      return [];
    }
  };
  const studentDiscountHandler = async (
    values: any,
    handler: HandlerCallbackInterface,
  ) => {
    try {
      setLoadingState(true);
      const res: any = await postApi(apiUrl.student_discount.post_add, values);
      if (typeof handler?.onSuccess === "function") {
        handler?.onSuccess(res);
      }
      setSuccessState(true, res?.message || "Discount applied successfully");
    } catch (err) {
      setErrorState(true, err?.message);
    } finally {
      setLoadingState(false);
    }
  };
  const contextValues = {
    getStudentFeeAlongWithDiscountHandler,
    studentDiscountHandler,
  };

  return (
    <DiscountFeeContext.Provider value={contextValues}>
      {children}
    </DiscountFeeContext.Provider>
  );
};

export default DataContextProvider;
