import React from "react";
import { LocalStorageNameEnum } from "interfaces";

function UseFormSaveHook() {
  const getFormDataHandler = (name: LocalStorageNameEnum) => {
    const value = localStorage.getItem(name);
    if (value) {
      return JSON.parse(value);
    } else {
      return null;
    }
  };
  const setFormDataHandler = (name: LocalStorageNameEnum, values: any) => {
    localStorage.setItem(name, JSON.stringify(values));
  };
  const clearFormDataHandler = (name?: LocalStorageNameEnum) => {
    if (name) {
      localStorage.removeItem(name);
    } else {
      localStorage.clear();
    }
  };
  return {
    getFormDataHandler,
    setFormDataHandler,
    clearFormDataHandler,
  };
}

export default UseFormSaveHook;
