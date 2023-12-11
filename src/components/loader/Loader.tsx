import React from "react";
import "./styles.css";

export default function Loader() {
  return (
    <div className="fixed z-[10000] flex items-center justify-center bg-gray-700 bg-opacity-5 w-full h-full top-0 left-0">
      <div className="flex gap-5 flex-col ">
        <span className="loader"></span>
        <span className={"text-[30px] font-bold "}>GSCAPS</span>
      </div>
    </div>
  );
}
