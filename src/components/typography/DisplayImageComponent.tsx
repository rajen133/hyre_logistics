import React, { useMemo, useState } from "react";
interface propsInterface {
  imagePath?: string;
  name: string;
  lastName?: string;
  customStyle?: string;
  color?: string;
}
function DisplayImageComponent({
  imagePath,
  customStyle,
  name,
  lastName,
  color,
}: propsInterface) {
  const [haveError, setError] = useState(false);
  const firstChar = name?.charAt(0) || "U";
  const lastNameFirstChar = lastName?.charAt(0) || "";
  const haveName = !!name;
  const selectedBGColor = useMemo(() => {
    const colors = [
      "#E83350",
      "#EC4849",
      "#0ABDE3",
      "#A3CB37",
      "#FAD02E",
      "#8B78E6",
    ];
    const randomIndex = Math.floor(Math.random() * colors.length);
    return colors[randomIndex];
  }, [name]);
  return (
    <div
      style={{
        backgroundColor:
          !haveError && imagePath
            ? "transparent"
            : !haveName
              ? "lightgray"
              : color || selectedBGColor,
      }}
      className={`flex  items-center justify-center  ${
        customStyle || "w-[30px] h-[30px] text-[12px]"
      } font-displaySemiBold rounded-full text-white uppercase`}
    >
      {imagePath && !haveError ? (
        <img
          alt={"profile"}
          onError={() => setError(true)}
          src={imagePath}
          className={"w-full h-full rounded-full object-contain"}
        />
      ) : (
        `${firstChar}${lastNameFirstChar}`
      )}
    </div>
  );
}

export default DisplayImageComponent;
