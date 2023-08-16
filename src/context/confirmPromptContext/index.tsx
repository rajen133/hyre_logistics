import React from "react";
import { createContext, useState } from "react";
import { PromptModal } from "components";

export const ConfirmContext = createContext({
  prompt: "",
  isOpen: false,
  proceed: null,
  cancel: null,
  setConfirm(payload) {},
});

const ConfirmContextProvider = ({ children }) => {
  const [confirm, setConfirm] = useState({
    prompt: "",
    isOpen: false,
    proceed: null,
    cancel: null,
  });

  return (
    <ConfirmContext.Provider value={{ ...confirm, setConfirm }}>
      <PromptModal />
      {children}
    </ConfirmContext.Provider>
  );
};

export default ConfirmContextProvider;
