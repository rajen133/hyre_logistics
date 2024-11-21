import React from "react";
import Logo from "assets/images/gsLogo.png";
import LoginImage from "assets/images/features.jpg";

function AuthTemplate({ children }) {
  return (
    <div className={"grid grid-cols-12 h-[100vh]"}>
      <div
        className={
          "flex flex-col items-center justify-around col-span-7 p-10 bg-blue-500  text-white "
        }
      >
        <div className={"w-full"}>
          <div
            className={
              "flex flex-col bg-white w-[60px] h-[60px] rounded-full shadow-md"
            }
          >
            <img
              alt={"logo"}
              src={Logo}
              className={"w-full h-full object-contain"}
            />
          </div>
        </div>
        <div
          className={
            "flex h-[380px] overflow-hidden w-[380px] bg-white  shadow-md items-center justify-center rounded-full"
          }
        >
          <img
            alt={"loginImage"}
            className={"object-cover h-full w-full "}
            src={LoginImage}
          />
        </div>
        <div className={"flex flex-col gap-2 items-center"}>
          <h1 className=" font-displayBold text-[22px]">
            GSCAPS - "Empower. Engage. Excel"
          </h1>
          <p className={"text-[16px] text-center"}>
            "Empower Education, Simplify Success: Unleash Potential with Our
            Complete School Management Software!"
          </p>
        </div>
      </div>
      <div className={"grid col-span-5 bg-white px-20"}>{children}</div>
    </div>
  );
}

export default AuthTemplate;
