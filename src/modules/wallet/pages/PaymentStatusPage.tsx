import React from "react";
import { getIconsHandler } from "utils";
import { AppIconType } from "interfaces";
import { MyButton } from "components";

const PaymentStatusPage = () => {
  const CheckIcon = getIconsHandler(AppIconType.CHECK);
  return (
    <div className="h-full w-full flex items-center justify-center bg-bgSecondary">
      <div className="bg-gray-800 rounded-lg p-6 shadow-lg min-w-[500px] text-white">
        {/* Payment Successful */}
        <div className="text-center">
          <div className="flex justify-center mb-2">
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
              <CheckIcon />
            </div>
          </div>
          <h3 className="text-lg font-semibold mb-2">Payment Successful!</h3>
          <div className="flex items-center justify-center space-x-1 mb-2">
            <span className="text-sm font-medium">NPR</span>
            <span className="text-2xl font-bold">135.00</span>
          </div>
          <p className="text-gray-400 mb-4">21 MAR, 2025 06:34 PM</p>
        </div>

        {/* Transaction Code */}
        <div className="bg-gray-700 rounded-lg p-3 flex justify-between items-center mb-4">
          <span className="text-gray-400">Transaction Code</span>
          <span className="font-mono text-white">{"0UTDB83"}</span>
        </div>

        {/* Done Button */}
        <MyButton
          block
          name={"View Details"}
          variant={"filled"}
          color={"green"}
        />
      </div>
    </div>
  );
};

export default PaymentStatusPage;
