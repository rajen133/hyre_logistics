import React, { createContext, useContext, useState } from "react";

import { Outlet } from "react-router-dom";
import { Api } from "services";

import { apiUrl } from "utils";
import { AppContext } from "context";
import { AttendanceStatusEnum } from "interfaces";

import { ContextInterface } from "./interface";

export const DataContext = createContext<ContextInterface>({
  isDailyAggregateAttendanceLoading: false,
  isAttendanceLedgerLoading: false,
  isPaymentReportLoading: false,
  dailyAggregateAttendance: { none: [] },
  attendanceLedger: [],
  paymentReports: [],
  handlers: {
    getDailyAggregateAttendanceReportHandler: function (payload: any) {},
    getAttendanceLedgerHandler(payload?: any): any {},
    getPaymentReportsHandler(payload?: any): any {},
  },
});

const DataContextProvider = () => {
  const { getApi } = Api();
  const {
    handlers: { setErrorState },
  } = useContext(AppContext);
  const [
    isDailyAggregateAttendanceLoading,
    setDailyAggregateAttendanceLoading,
  ] = useState(false);
  const [isPaymentReportLoading, setPaymentReportLoading] = useState(false);
  const [isAttendanceLedgerLoading, setAttendanceLedgerLoading] =
    useState(false);

  const [dailyAggregateAttendance, setDailyAggregateAttendance] = useState<any>(
    {},
  );
  const [attendanceLedger, setAttendanceLedger] = useState([]);
  const [paymentReports, setPaymentReports] = useState([]);

  const dataHandlers = {
    async getDailyAggregateAttendanceReportHandler(payload?: any) {
      try {
        setDailyAggregateAttendanceLoading(true);
        const res = await getApi(apiUrl.studentAttendance.dashboard, {
          ...payload,
          order_by_grades: true,
          processed: true,
        });
        let data = {};
        if (res?.data.length > 0) {
          res?.data?.forEach((e: any) => {
            e?.grades?.forEach((grade_details: any) => {
              if (grade_details?.level_id) {
                if (data?.[grade_details?.level_id]) {
                  //   find and replace
                  let findIndex = data?.[grade_details?.level_id]?.findIndex(
                    (_e: any) =>
                      _e?.grade_id == grade_details?.grade_id && _e?.stream_id
                        ? _e?.stream_id == grade_details?.stream_id
                        : true,
                  );
                  if (findIndex > -1) {
                    data[grade_details?.level_id][findIndex] = {
                      ...data[grade_details?.level_id][findIndex],
                      ...(e.status === AttendanceStatusEnum.ABSENT
                        ? {
                            absent: e?.total,
                          }
                        : {}),
                      ...(e.status === AttendanceStatusEnum.PRESENT
                        ? {
                            present: e?.total,
                          }
                        : {}),
                      ...(e.status === AttendanceStatusEnum.LATE
                        ? {
                            late: e?.total,
                          }
                        : {}),
                    };
                  } else {
                    data[grade_details?.level_id].push({
                      grade_id: grade_details?.grade_id,
                      stream_id: grade_details?.stream_id,
                      ...(e.status === AttendanceStatusEnum.ABSENT
                        ? {
                            absent: e?.total,
                          }
                        : {}),
                      ...(e.status === AttendanceStatusEnum.PRESENT
                        ? {
                            present: e?.total,
                          }
                        : {}),
                      ...(e.status === AttendanceStatusEnum.LATE
                        ? {
                            late: e?.total,
                          }
                        : {}),
                    });
                  }
                } else {
                  data[grade_details?.level_id] = [
                    {
                      grade_id: grade_details?.grade_id,
                      stream_id: grade_details?.stream_id,
                      absent:
                        e.status === AttendanceStatusEnum.ABSENT ? e?.total : 0,
                      present:
                        e.status === AttendanceStatusEnum.PRESENT
                          ? e?.total
                          : 0,
                      late:
                        e.status === AttendanceStatusEnum.LATE ? e?.total : 0,
                    },
                  ];
                }
              } else {
                if (data?.["none"]) {
                  //   find and replace
                  let findIndex = data?.["none"]?.findIndex((_e: any) => {
                    if (_e?.stream_id) {
                      return (
                        _e?.grade_id == grade_details?.grade_id &&
                        _e?.stream_id == grade_details?.stream_id
                      );
                    } else {
                      return _e?.grade_id == grade_details?.grade_id;
                    }
                  });
                  if (findIndex > -1) {
                    data["none"][findIndex] = {
                      ...data["none"][findIndex],
                      ...(e.status === AttendanceStatusEnum.ABSENT
                        ? {
                            absent: e?.total,
                          }
                        : {}),
                      ...(e.status === AttendanceStatusEnum.PRESENT
                        ? {
                            present: e?.total,
                          }
                        : {}),
                      ...(e.status === AttendanceStatusEnum.LATE
                        ? {
                            late: e?.total,
                          }
                        : {}),
                    };
                  } else {
                    data["none"].push({
                      grade_id: grade_details?.grade_id,
                      stream_id: grade_details?.stream_id,
                      ...(e.status === AttendanceStatusEnum.ABSENT
                        ? {
                            absent: e?.total,
                          }
                        : {}),
                      ...(e.status === AttendanceStatusEnum.PRESENT
                        ? {
                            present: e?.total,
                          }
                        : {}),
                      ...(e.status === AttendanceStatusEnum.LATE
                        ? {
                            late: e?.total,
                          }
                        : {}),
                    });
                  }
                } else {
                  data["none"] = [
                    {
                      grade_id: grade_details?.grade_id,
                      stream_id: grade_details?.stream_id,
                      absent:
                        e.status === AttendanceStatusEnum.ABSENT ? e?.total : 0,
                      present:
                        e.status === AttendanceStatusEnum.PRESENT
                          ? e?.total
                          : 0,
                      late:
                        e.status === AttendanceStatusEnum.LATE ? e?.total : 0,
                    },
                  ];
                }
              }
            });
          });
          setDailyAggregateAttendance(data);
        } else {
          setDailyAggregateAttendance(data);
        }
      } catch (err) {
        setErrorState(true, new Error(err)?.message);
      } finally {
        setDailyAggregateAttendanceLoading(false);
      }
    },
    async getAttendanceLedgerHandler(payload?: any) {
      try {
        setAttendanceLedgerLoading(true);
        const res = await getApi(apiUrl.studentAttendance.get_ledger, {
          ...payload,
          order_by_grades: true,
          processed: true,
        });
        setAttendanceLedger(res?.data);
      } catch (err) {
        setErrorState(true, new Error(err)?.message);
      } finally {
        setAttendanceLedgerLoading(false);
      }
    },
    async getPaymentReportsHandler(payload?: any) {
      try {
        setPaymentReportLoading(true);
        const res = await getApi(apiUrl.payment.getReports, {
          ...payload,
        });
        setPaymentReports(res?.data);
      } catch (err) {
        setErrorState(true, new Error(err)?.message);
      } finally {
        setPaymentReportLoading(false);
      }
    },
  };

  const contextValues = {
    isDailyAggregateAttendanceLoading,
    isAttendanceLedgerLoading,
    isPaymentReportLoading,
    paymentReports,
    dailyAggregateAttendance,
    attendanceLedger,
    handlers: dataHandlers,
  };

  return (
    <DataContext.Provider value={contextValues}>
      <Outlet />
    </DataContext.Provider>
  );
};

export default DataContextProvider;
