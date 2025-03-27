import { useState, useEffect } from "react";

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
}: {
  name: { first: string; last: string };
  profile?: string;
}) {
  const [bgColor, setBgColor] = useState("");

  useEffect(() => {
    setBgColor(getRandomColor());
  }, []);

  return (
    <div className=" flex items-center space-x-4">
      {profile ? (
        <img
          src={profile}
          alt="Profile"
          className="w-10 h-10 rounded-full object-cover"
        />
      ) : (
        <div
          className={`w-10 h-10 flex items-center justify-center rounded-full text-white text-xl font-bold ${bgColor}`}
        >
          {name?.first?.charAt(0)}
          {name?.last?.charAt(0)}
        </div>
      )}
      <span className=" font-medium text-gray-800">
        {name?.first || ""} {name?.last || ""}
      </span>
    </div>
  );
}
