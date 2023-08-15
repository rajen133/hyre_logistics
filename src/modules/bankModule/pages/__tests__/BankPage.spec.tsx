import React from "react";

import { vi } from "vitest";

import { render, waitFor, screen } from "utils/test-utils";

import BankPage from "../BankPage";
import { BankContext } from "../../context";
import { BankInterface } from "interfaces";

const banks: BankInterface[] = [
  { id: 1, name: "NRB", code: "" },
  { id: 2, name: "NBB", code: "" },
];

describe("Bank Page", () => {
  it("should render the page title and table with banks", async function () {
    render(
      <BankContext.Provider
        value={{
          banks: banks,
          isLoading: false,
          handlers: {
            getBanksHandler() {},
          },
        }}
      >
        <BankPage />
      </BankContext.Provider>
    );
    await waitFor(() => {
      // Assert the table columns
      const tableHeader = screen.getByText("Name");
      expect(tableHeader).toBeInTheDocument();

      // Assert the table rows
      const nrb = screen.getByText("NRB");
      const nbb = screen.getByText("NBB");
      expect(nrb).toBeInTheDocument();
      expect(nbb).toBeInTheDocument();
    });
  });
  it("should call the getGradeHandler when the component mounts", async function () {
    const getBanksHandler = vi.fn();
    render(
      <BankContext.Provider
        value={{
          banks: banks,
          isLoading: false,
          handlers: {
            getBanksHandler: getBanksHandler,
          },
        }}
      >
        <BankPage />
      </BankContext.Provider>
    );
    expect(getBanksHandler).toHaveBeenCalled();
  });
});
