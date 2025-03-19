import React, { useState } from "react";
import { MyButton, MyModal } from "components";
import { AppIconType } from "interfaces";
import Logo from "assets/logo.jpg";

function LoadBalanceComponent() {
  const [isOpen, setOpen] = useState(false);
  return (
    <>
      <MyButton
        onClick={() => setOpen(true)}
        iconType={AppIconType.ADD}
        name={"Load Balance"}
      />
      {isOpen && (
        <MyModal title={"Load Balance"} onCancel={() => setOpen(false)}>
          <div>
            <div className=" text-gray-600">
              <span className={"text-black font-medium"}>Instruction</span>
              <ol className="list-decimal list-inside space-y-1">
                <li>Download the QR code and load the desired amount.</li>
                <li>After payment, upload your receipt.</li>
                <li>It might take some time to verify your balance.</li>
              </ol>
            </div>
            <div className={"flex flex-col gap-5"}>
              <MyButton
                iconType={AppIconType.DOWNLOAD}
                name={"Download QR"}
                variant={"outlined"}
              />
              <div className={"flex justify-center"}>
                <img
                  src={Logo}
                  alt={"logo"}
                  className={"h-[250px] rounded-md"}
                />
              </div>
            </div>
          </div>
        </MyModal>
      )}
    </>
  );
}

export default LoadBalanceComponent;
