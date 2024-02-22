import React from "react";
import Logo from "assets/images/gsLogo.png";
import LoginImage from "assets/images/login_image.svg";

function AuthTemplate({ children }) {
  return (
    <div className={"grid grid-cols-12 h-[100vh] "}>
      <div
        className={
          "flex flex-col justify-around col-span-7 p-10 bg-blue-500  text-white "
        }
      >
        <div
          className={
            "flex flex-col bg-white w-[100px] h-[100px] rounded-full shadow-md"
          }
        >
          <img
            alt={"logo"}
            src={Logo}
            className={"w-full h-full object-contain"}
          />
        </div>

        <div className={"flex items-center justify-center"}>
          <img
            alt={"loginImage"}
            className={"object-contain h-[300px] w-[300px]"}
            src={LoginImage}
          />
        </div>
        <div className={"flex flex-col gap-2 items-center"}>
          <h1 className=" font-displayBold text-[22px]">
            GSCAPS - Complete School Management Software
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
