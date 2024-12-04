import React, { useMemo, useState } from "react";
interface propsInterface {
  imagePath?: string;
  name: string;
  customStyle?: string;
}
function DisplayImageComponent({
  imagePath,
  customStyle,
  name,
}: propsInterface) {
  const [haveError, setError] = useState(false);
  const firstChar = name?.charAt(0) || "U";
  const colors = [
    "#E83350",
    "#EC4849",
    "#0ABDE3",
    "#A3CB37",
    "#FAD02E",
    "#8B78E6",
  ];
  const selectedBGColor = useMemo(() => {
    const randomIndex = Math.floor(Math.random() * colors.length);
    return colors[randomIndex];
  }, [name]);
  return (
    <div
      style={{
        backgroundColor:
          !haveError && imagePath ? "transparent" : selectedBGColor,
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
        firstChar
      )}
    </div>
  );
}

export default DisplayImageComponent;
