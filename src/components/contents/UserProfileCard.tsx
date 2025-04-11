import { useState, useEffect } from "react";
import { Rate } from "antd";
import { UserIconPlaceholder } from "components";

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
  title,
  textClassName,
}: {
  name: { first?: string; last?: string };
  profile?: string;
  rating?: number;
  textClassName?: string;
  title?: string;
  allowMultiLine?: boolean;
}) {
  const [bgColor, setBgColor] = useState("");
  const [errorOnLoadingImage, setErrorLoadingImage] = useState(false);

  useEffect(() => {
    setBgColor(getRandomColor());
  }, []);

  const fullName = `${name?.first || ""} ${name?.last || ""}`.trim();

  return (
    <div className=" flex items-center space-x-3">
      <UserIconPlaceholder />
      <div className={"flex flex-col"}>
        <span className={` font-medium ${textClassName}`}>
          {name?.first || ""} {name?.last || ""}
        </span>
        {title && <span className={"text-xs text-ash-500"}>{title}</span>}
        {rating && <Rate className={"text-[12px]"} allowHalf value={rating} />}
      </div>
    </div>
  );
}
