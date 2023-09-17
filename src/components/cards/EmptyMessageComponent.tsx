import React from "react";
import EmptyImage from "assets/images/emptyMessage.svg";
interface PropsInterface {
  message: string;
}
function EmptyMessageComponent({ message }: PropsInterface) {
  return (
    <div className={"flex flex-col gap-5 items-center gap-2"}>
      <img className={"w-[150px] h-[150px] "} src={EmptyImage} />
      <span className={" text-gray-400 text-[16px]"}>{message}</span>
    </div>
  );
}

export default EmptyMessageComponent;
