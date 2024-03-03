import { DateTypeEum, LanguageTypeEnum } from "interfaces";
import moment from "moment";
import NepaliDate from "nepali-date-converter";
import { getMonthFirstLastDateHandler } from "react-ad-bs-calendar";

class DateController {
  private mode: DateTypeEum = DateTypeEum.ENGLISH;
  private language: LanguageTypeEnum = LanguageTypeEnum.ENGLISH;
  private dateFormat = "YYYY-MM-DD";
  constructor(
    mode: DateTypeEum = DateTypeEum.ENGLISH,
    language: LanguageTypeEnum = LanguageTypeEnum.ENGLISH,
  ) {
    if (mode) {
      this.mode = mode;
    }
    if (language) {
      this.language = language;
    }
  }

  public formatDate(date: Date | string) {
    if (!date) return;
    if (typeof date === "string") {
      date = new Date(date);
    }
    return moment(date).format(this.dateFormat);
  }
  public getBSDate(adDate: Date | string) {
    try {
      if (!adDate) return null;
      return NepaliDate.fromAD(new Date(adDate)).format(
        this.dateFormat,
        this.language,
      );
    } catch (err) {
      console.log("get-system-date-error", new Error(err).message);
      return "Invalid date";
    }
  }
  public systemFormatDate(adDate: Date | string) {
    try {
      // It accepts date in  AD date format. If mode= nepali, then convert to BS date else return ad date
      const date = this.formatDate(adDate);
      if (this.mode === DateTypeEum.ENGLISH) {
        return date;
      } else {
        return this.getBSDate(date);
      }
    } catch (err) {
      console.log(err);
      return "Invalid date";
    }
  }

  public monthStartEndDateHandler(adDate: string | Date) {
    // FIXME: package issue;
    const monthCountIncrement = this.mode === DateTypeEum.NEPALI ? 2 : 1;
    const { lastDate, firstDate } = getMonthFirstLastDateHandler({
      ad_date: {
        year: new Date(adDate).getFullYear(),
        day: new Date(adDate).getDay(),
        month: new Date(adDate).getMonth() + monthCountIncrement,
      },
      mode: this.mode == DateTypeEum.NEPALI ? "BS" : "AD",
    });

    return {
      lastDate,
      firstDate,
    };
  }
}

export default DateController;
