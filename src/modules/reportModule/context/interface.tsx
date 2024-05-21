export interface ContextInterface {
  isDailyAggregateAttendanceLoading: boolean;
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
  handlers: {
    getDailyAggregateAttendanceReportHandler(payload?: any): any;
  };
}
