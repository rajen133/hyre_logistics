import { useState, useEffect } from "react";
import { Rate } from "antd";
import ViewFile from "./ViewFile";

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
                                          allowMultiLine = true,
                                        }: {
  name: { first?: string; last?: string };
  profile?: string;
  rating?: number;
  textClassName?: string;
  allowMultiLine?: boolean;
}) {
  const [bgColor, setBgColor] = useState("");
  const [errorOnLoadingImage, setErrorLoadingImage] = useState(false);

  useEffect(() => {
    setBgColor(getRandomColor());
  }, []);

  const fullName = `${name?.first || ""} ${name?.last || ""}`.trim();

  return (
    <div className="flex items-center space-x-3">
      {profile && !errorOnLoadingImage ? (
        <ViewFile
          onError={(status) => setErrorLoadingImage(status)}
          canPreview={false}
          name={[profile]}
          className="max-h-8 max-w-8 object-cover rounded-full"
        />
      ) : (
        <div
          className={`w-8 h-8 flex items-center justify-center rounded-full text-white text-sm font-bold ${bgColor}`}
        >
          {name?.first?.charAt(0)}
          {name?.last?.charAt(0)}
        </div>
      )}
      <div className="flex flex-col">
        <span
          className={`font-medium ${textClassName} ${
            allowMultiLine
              ? ""
              : "max-w-[180px] whitespace-nowrap overflow-hidden text-ellipsis"
          }`}
        >
  {fullName}
</span>

        {rating && <Rate className="text-[12px]" allowHalf disabled value={rating} />}
      </div>
    </div>
  );
}