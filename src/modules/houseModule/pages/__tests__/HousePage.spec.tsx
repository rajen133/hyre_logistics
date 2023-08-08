import React from "react";

import { vi } from "vitest";

import { render, waitFor, screen } from "utils/test-utils";

import HousePage from "../HousePage";
import { HouseContext } from "../../context";
import { HouseInterface } from "interfaces";

const mockHouses: HouseInterface[] = [
  { id: 1, name: "Blue", code: "B" },
  { id: 2, name: "Red", code: "R" },
];

describe("House Page", () => {
  it("should render the page and table", async function () {
    render(
      <HouseContext.Provider
        value={{
          houses: mockHouses,
          isLoading: false,
          handlers: {
            getHousesHandler() {},
          },
        }}
      >
        <HousePage />
      </HouseContext.Provider>
    );
    await waitFor(() => {
      // Assert the table columns
      const tableHeader = screen.getByText("Name");
      expect(tableHeader).toBeInTheDocument();

      // Assert the table rows
      const red = screen.getByText("Red");
      const blue = screen.getByText("Blue");
      expect(red).toBeInTheDocument();
      expect(blue).toBeInTheDocument();
    });
  });
  it("should call the getHouseHandler when the component mounts", async function () {
    const getHouseMockHandler = vi.fn();
    render(
      <HouseContext.Provider
        value={{
          houses: mockHouses,
          isLoading: false,
          handlers: {
            getHousesHandler: getHouseMockHandler,
          },
        }}
      >
        <HousePage />
      </HouseContext.Provider>
    );
    expect(getHouseMockHandler).toHaveBeenCalled();
  });
});
