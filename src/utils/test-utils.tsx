import React, { ReactElement } from "react";
import { BrowserRouter } from "react-router-dom";

import { render, RenderOptions } from "@testing-library/react";

import {
  AppContextProvider,
  OptionContextProvider,
  PusherContextProvider,
  DashboardContextProvider,
} from "../context";

const AllTheProviders = ({ children }: { children: React.ReactNode }) => {
  return (
    <BrowserRouter>
      <AppContextProvider>
        <OptionContextProvider>
          <PusherContextProvider>
            <DashboardContextProvider>{children}</DashboardContextProvider>
          </PusherContextProvider>
        </OptionContextProvider>
      </AppContextProvider>
    </BrowserRouter>
  );
};

const customRender = (
  ui: ReactElement,
  options?: Omit<RenderOptions, "wrapper">
) => render(ui, { wrapper: AllTheProviders, ...options });

export * from "@testing-library/react";
export { customRender as render };
