import { useContext } from "react";
import DateController from "../services/DateController";
import { AppContext } from "context";
import { LanguageTypeEnum } from "interfaces";

function UseDateHook(props?: { language?: LanguageTypeEnum }) {
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const dateLanguage = profileDetails?.preference?.default_language;
  const dateMode = profileDetails?.preference?.default_date;
  const SystemDate = new DateController(
    dateMode,
    props?.language || dateLanguage,
  );
  const systemFormatDateHandler = (date: Date | string) => {
    return SystemDate.systemFormatDate(date);
  };
  return {
    systemFormatDate: systemFormatDateHandler,
  };
}

export default UseDateHook;
