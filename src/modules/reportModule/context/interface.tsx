import { AttendanceLedgerInterface, PaymentInterface } from "interfaces";

export interface ContextInterface {
  isDailyAggregateAttendanceLoading: boolean;
  isAttendanceLedgerLoading: boolean;
  isPaymentReportLoading: boolean;
  dailyAggregateAttendance: {
    none: {
      absent: number;
      present: number;
      late: number;
      grade_id: string;
      stream_id: string;
    }[];
    [level_id: string]: {
      absent: number;
      present: number;
      late: number;
      grade_id: string;
      stream_id: string;
    }[];
  };
  attendanceLedger: AttendanceLedgerInterface[];
  paymentReports: PaymentInterface[];
  handlers: {
    getDailyAggregateAttendanceReportHandler(payload?: any): any;
    getAttendanceLedgerHandler(payload?: any): any;
    getPaymentReportsHandler(payload?: any): any;
  };
}
