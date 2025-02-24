import React, { createContext, useContext, useState } from "react";

import { Api } from "services";

import { apiUrl } from "utils";
import { AppContext, OptionContext } from "context";
import {
  InventoryProductStatsApiInterface,
  InventoryReportApiInterface,
  InventoryReportInterface,
} from "interfaces";

interface ReportContextInterface {
  isInventoryReportLoading: boolean;
  inventoryReport: InventoryReportInterface[];
  getInventoryReportHandler(query: any): Promise<any>;
}
export const ReportContext = createContext<ReportContextInterface>({
  inventoryReport: [],
  isInventoryReportLoading: false,
  async getInventoryReportHandler(query) {},
});

const DataContextProvider = ({ children }) => {
  const { getApi } = Api();
  const {
    handlers: { setErrorState },
  } = useContext(AppContext);
  const {
    options: { inventoryProductOptions },
  } = useContext(OptionContext);
  const [isInventoryReportLoading, setInventoryReportLoading] = useState(false);
  const [inventoryReport, setInventoryReport] = useState([]);

  const dataHandlers = {
    getInventoryReportHandler: async (query?: any) => {
      try {
        setInventoryReportLoading(true);
        const data = await Promise.all([
          getApi(apiUrl.inventoryProducts.get_inOutStatement, {
            "in-out-report": "true",
            ...query,
          }),
          getApi(apiUrl.inventoryProducts.get_inOutStatement, query),
        ]);
        const stats: Record<string, InventoryProductStatsApiInterface> =
          data[0]?.data;

        const report: InventoryReportApiInterface[] = data[1]?.data;

        let tempProducts: Record<string, InventoryReportInterface> = {};

        inventoryProductOptions?.forEach((e) => {
          const productStats = stats[e?.id];
          tempProducts[e?.id] = {
            product: e,
            stockIn: [],
            stockOut: [],
            balance: productStats?.balance,
            out: productStats?.out,
            product_id: e?.id,
            opening: productStats?.opening,
            in: productStats?.in,
          };
        });

        report?.forEach((e) => {
          if (tempProducts[e?.product_id]) {
            if (e?.transaction_type === "out") {
              tempProducts[e?.product_id].stockOut.push(e);
            } else {
              tempProducts[e?.product_id].stockIn.push(e);
            }
          }
        });

        setInventoryReport(Object.values(tempProducts));
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setInventoryReportLoading(false);
      }
    },
  };

  const contextValues = {
    isInventoryReportLoading,
    inventoryReport,
    ...dataHandlers,
  };

  return (
    <ReportContext.Provider value={contextValues}>
      {children}
    </ReportContext.Provider>
  );
};

export default DataContextProvider;
