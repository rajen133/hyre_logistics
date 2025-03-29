import { useState, useEffect } from "react";
import { useApiManager } from "hooks";
import ViewFile from "./ViewFile";
import { Rate } from "antd";

const getRandomColor = () => {
  const colors = [
    "bg-red-500",
    "bg-blue-500",
    "bg-green-500",
    "bg-yellow-500",
    "bg-purple-500",
  ];
  return colors[Math.floor(Math.random() * colors.length)];
};

export default function UserProfileCard({
  name,
  profile,
  rating,
  textClassName,
}: {
  name: { first?: string; last?: string };
  profile?: string;
  rating?: number;
  textClassName?: string;
}) {
  const [bgColor, setBgColor] = useState("");
  const [errorOnLoadingImage, setErrorLoadingImage] = useState(false);

  useEffect(() => {
    setBgColor(getRandomColor());
  }, []);

  return (
    <div className=" flex items-center space-x-3">
      {profile && !errorOnLoadingImage ? (
        <ViewFile
          onError={(status) => setErrorLoadingImage(status)}
          canPreview={false}
          name={[profile]}
          className={"max-h-8 max-w-8 rounded-full"}
        />
      ) : (
        <div
          className={`w-8 h-8 flex items-center justify-center rounded-full text-white text-sm font-bold ${bgColor}`}
        >
          {name?.first?.charAt(0)}
          {name?.last?.charAt(0)}
        </div>
      )}
      <div className={"flex flex-col"}>
        <span className={` font-medium text-gray-800 ${textClassName}`}>
          {name?.first || ""} {name?.last || ""}
        </span>
        {rating && <Rate className={"text-[12px]"} allowHalf value={rating} />}
      </div>
    </div>
  );
}
