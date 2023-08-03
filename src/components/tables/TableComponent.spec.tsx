// table.test.js
import React from "react";
import { render } from "@testing-library/react";
import TableComponent, { TableRow } from "./TableComponent"; // Adjust the import path based on your project structure

// Sample test data
const columns = [
  { title: "ID", render: (item) => item.id },
  { title: "Name", render: (item) => item.name },
];
const dataSource = [
  { id: 1, name: "John Doe" },
  { id: 2, name: "Jane Smith" },
];
const loadingData = { isLoading: true, loadingRow: 5 };

describe("TableComponent", () => {
  test("renders table headers correctly", () => {
    const { getAllByRole } = render(
      <TableComponent loading={null} column={columns} dataSource={dataSource} />
    );

    const headerCells = getAllByRole("columnheader");
    expect(headerCells).toHaveLength(columns.length);
    expect(headerCells[0]).toHaveTextContent("ID");
    expect(headerCells[1]).toHaveTextContent("Name");
  });

  test("renders loading skeletons when loading is true", () => {
    const { getAllByTestId } = render(
      <TableComponent loading={loadingData} column={columns} dataSource={[]} />
    );

    const skeletonElements = getAllByTestId("loading-skeleton");
    expect(skeletonElements).toHaveLength(loadingData.loadingRow * 2);
  });
  test("renders default loading skeletons length when loading is true", () => {
    const { getAllByTestId } = render(
      <TableComponent
        loading={{
          isLoading: true,
        }}
        column={columns}
        dataSource={[]}
      />
    );

    const skeletonElements = getAllByTestId("loading-skeleton");
    expect(skeletonElements).toHaveLength(16);
  });

  test("renders table rows correctly with actual data", () => {
    const { getAllByRole } = render(
      <TableComponent loading={null} column={columns} dataSource={dataSource} />
    );

    const tableRows = getAllByRole("row");
    expect(tableRows).toHaveLength(dataSource.length);

    // Check the content of the first row
    const row1Cells = tableRows[0].querySelectorAll("td");
    expect(row1Cells[0]).toHaveTextContent("1"); // ID
    expect(row1Cells[1]).toHaveTextContent("John Doe"); // Name

    // Check the content of the second row
    const row2Cells = tableRows[1].querySelectorAll("td");
    expect(row2Cells[0]).toHaveTextContent("2"); // ID
    expect(row2Cells[1]).toHaveTextContent("Jane Smith"); // Name
  });

  test("renders 'No data' message when dataSource is empty", () => {
    const { getByText } = render(
      <TableComponent loading={null} column={columns} dataSource={[]} />
    );

    const noDataMessage = getByText("No data");
    expect(noDataMessage).toBeInTheDocument();
  });
});

describe("TableRow", () => {
  test("renders loading skeleton in each cell when isLoading is true", () => {
    const { getAllByTestId } = render(
      <table>
        <tbody>
          <TableRow
            index={0}
            column={columns}
            isLoading={true}
            item={dataSource[0]}
          />
        </tbody>
      </table>
    );

    const skeletonElements = getAllByTestId("loading-skeleton");
    expect(skeletonElements).toHaveLength(columns.length);
  });

  test("renders actual content returned by render function when isLoading is false", () => {
    const { getByText } = render(
      <table>
        <tbody>
          <TableRow
            index={0}
            column={columns}
            isLoading={false}
            item={dataSource[0]}
          />
        </tbody>
      </table>
    );

    const cell1Content = getByText("1"); // ID
    const cell2Content = getByText("John Doe"); // Name

    expect(cell1Content).toBeInTheDocument();
    expect(cell2Content).toBeInTheDocument();
  });
});
