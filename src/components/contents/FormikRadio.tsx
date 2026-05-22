import { useFormikContext } from "formik";
import { getIconsHandler } from "utils";
import { AppIconType } from "interfaces";

function FormikRadio({ value, icon, label, iconClassName = "" }: any) {
  const { values, setFieldValue } = useFormikContext<any>();

  const isSelected = values.serviceProvider === value;

  const RadioOn = getIconsHandler(AppIconType.RADIO_ON);
  const RadioOff = getIconsHandler(AppIconType.RADIO_OFF);

  const Icon = isSelected ? RadioOn : RadioOff;

  return (
    <div
      onClick={() => setFieldValue("serviceProvider", value)}
      className={`flex items-center gap-4 p-3 cursor-pointer rounded-md 
      ${isSelected ? "bg-blue-50 border border-blue-500" : "border border-transparent"}`}
    >
      <Icon className="text-lg text-blue-500" />

      <div className="flex items-center gap-4">
        <img
          src={icon}
          className={`h-10 w-10 shrink-0 object-contain shadow-sm ${iconClassName}`.trim()}
        />
        <div className="text-md font-medium">{label}</div>
      </div>
    </div>
  );
}
export default FormikRadio;
