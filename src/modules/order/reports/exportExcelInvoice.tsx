import type { CellValue, Font, Style } from "exceljs";
import moment from "moment";
import { toWords } from "number-to-words";
import type { IOrder, IPackageInvoice, IPackageInvoiceItem } from "interfaces";
import { formatWeight, getAddressHandler, getPhoneWithCountryCode } from "utils";

type PackageInfo = {
  items: Record<number, IPackageInvoiceItem[]>;
  totalWeight: number;
  totalQty: number;
  totalPrice: number;
};

export const handleExcelExport = async ({
  setIsExporting,
  invoiceDetails,
  order,
  packageInfo,
  showPackageLabelInInvoice = true,
}: {
  setIsExporting: (val: boolean) => void;
  invoiceDetails?: IPackageInvoice | null;
  order?: IOrder | null;
  packageInfo: PackageInfo;
  showPackageLabelInInvoice?: boolean;
}) => {
  try {
    setIsExporting(true);

    const ExcelJS = await import("exceljs");
    const workbook = new ExcelJS.Workbook();
    const ws = workbook.addWorksheet("Invoice", {
      properties: { defaultRowHeight: 18 },
      pageSetup: {
        paperSize: 9, // A4
        orientation: "portrait",
        fitToPage: true,
        fitToWidth: 1,
        fitToHeight: 1,
        horizontalCentered: true,
        verticalCentered: false,
        margins: {
          left: 0.3,
          right: 0.3,
          top: 0.35,
          bottom: 0.35,
          header: 0.1,
          footer: 0.1,
        },
      },
      views: [{ state: "normal", showGridLines: false }],
    });

    const currency = (invoiceDetails?.currency || "").toUpperCase();

    const vendorName = (order?.vendor?.name || "N/A").toUpperCase();
    const vendorStreet = (order?.vendor?.address?.street || "").toUpperCase();
    const vendorCounty = (order?.vendor?.address?.county || "").toUpperCase();
    const vendorPhone = (order?.vendor?.phone || "N/A").toUpperCase();
    const vendorEmail = (order?.vendor?.primaryEmail || "N/A").toUpperCase();

    const consigneeName = (order?.consignee?.name || "N/A").toUpperCase();
    const consigneeAddress = (getAddressHandler(order?.consignee?.address) || "N/A").toUpperCase();
    const consigneePhone = getPhoneWithCountryCode(
      order?.consignee?.phone,
      order?.destinationCountry
    ).toUpperCase();

    const wayBill = (order?.wayBillNumber || "").toUpperCase();
    const invoiceDate = moment(invoiceDetails?.invoiceDate).isValid()
      ? moment(invoiceDetails?.invoiceDate).format("DD/MM/YYYY")
      : "";
    const totalBox = `${order?.itemsVendor?.length || 0} BOX`;
    const weight = `${formatWeight(order?.totalChargeableWeight)} KGS`;
    const carrier = "COURIER";
    const packageDescriptionByBoxNumber = new Map(
      (order?.itemsVendor || []).map((item) => [
        Number(item?.serialNumber),
        item?.description?.trim() || "",
      ])
    );

    // Column layout: A..G (7 cols like your table)
    ws.columns = [
      { key: "A", width: 7 }, // S.NO
      { key: "B", width: 22 }, // DESC
      { key: "C", width: 22 }, // CUSTOM CODE
      { key: "D", width: 12 }, // UNIT TYPE
      { key: "E", width: 8 }, // QTY
      { key: "F", width: 14 }, // UNIT VALUE
      { key: "G", width: 14 }, // SUB TOTAL
    ];

    const thinBorder = {
      top: { style: "thin", color: { argb: "FFD0D0D0" } },
      left: { style: "thin", color: { argb: "FFD0D0D0" } },
      bottom: { style: "thin", color: { argb: "FFD0D0D0" } },
      right: { style: "thin", color: { argb: "FFD0D0D0" } },
    } as const;

    const set = (addr: string, value: CellValue, style?: Partial<Style>) => {
      const cell = ws.getCell(addr);
      cell.value = value;
      if (style) cell.style = { ...cell.style, ...style };
      return cell;
    };

    const merge = (from: string, to: string) => ws.mergeCells(`${from}:${to}`);

    const fill = (argb: string) => ({
      type: "pattern" as const,
      pattern: "solid" as const,
      fgColor: { argb },
    });

    const font = (opts?: Partial<Font>) => ({
      name: "Arial",
      size: 10,
      ...opts,
    });

    // ========= Header (match PDF layout) =========
    // Row 1: Right black banner
    merge("E1", "G1");
    set("E1", "INVOICE AND PACKING LIST", {
      font: font({ bold: true, color: { argb: "FFFFFFFF" } }),
      alignment: { horizontal: "center", vertical: "middle" },
      fill: fill("FF000000"),
    });
    ws.getRow(1).height = 22;

    // Left block: FROM
    set("A2", "FROM", { font: font({ bold: true }) });
    merge("A3", "C3");
    set("A3", vendorName, { font: font({ bold: true }) });
    merge("A4", "C4");
    set("A4", [vendorStreet, vendorCounty].filter(Boolean).join(", "), {});
    merge("A5", "C5");
    set("A5", `TEL: ${vendorPhone}`, {});
    merge("A6", "C6");
    set("A6", `EMAIL: ${vendorEmail}`, {});

    // Right block: invoice meta (right aligned)
    merge("E2", "G2");
    set("E2", `SHIPPER INVOICE NO: ${wayBill}`, {
      font: font({ bold: true }),
      alignment: { horizontal: "right" },
    });

    merge("E3", "G3");
    set("E3", `SHIPPER INVOICE DATE: ${invoiceDate}`, {
      font: font({ bold: true }),
      alignment: { horizontal: "right" },
    });

    merge("E4", "G4");
    set("E4", `TOTAL BOX: ${totalBox}`, {
      font: font({ bold: true }),
      alignment: { horizontal: "right" },
    });

    merge("E5", "G5");
    set("E5", `WEIGHT: ${weight}`, {
      font: font({ bold: true }),
      alignment: { horizontal: "right" },
    });

    merge("E6", "G6");
    set("E6", `CARRIER: ${carrier}`, {
      font: font({ bold: true }),
      alignment: { horizontal: "right" },
    });

    // TO block
    set("A8", "TO", { font: font({ bold: true }) });
    merge("A9", "C9");
    set("A9", consigneeName, { font: font({ bold: true }) });
    merge("A10", "C10");
    set("A10", consigneeAddress, {});
    merge("A11", "C11");
    set("A11", `TEL: ${consigneePhone}`, {});
    ws.getRow(7).height = 8;
    ws.getRow(12).height = 10;

    // ========= Table =========
    const headerRow = 13;
    ws.getRow(headerRow).height = 30;

    const headers = [
      "S.NO",
      "DESCRIPTION OF GOODS",
      "CUSTOM COMMODITY CODE",
      "UNIT TYPE",
      "QTY",
      `UNIT VALUE (${currency})`,
      `SUB TOTAL (${currency})`,
    ];

    headers.forEach((h, i) => {
      const cell = ws.getCell(headerRow, i + 1);
      cell.value = h;
      cell.style = {
        font: font({ bold: true }),
        alignment: { horizontal: "center", vertical: "middle", wrapText: true },
        fill: fill("FFE6E6E6"),
        border: thinBorder,
      };
    });

    let r = headerRow + 1;

    const sortedBoxNumbers = Object.keys(packageInfo.items || {})
      .map((x) => Number(x))
      .filter((x) => Number.isFinite(x))
      .sort((a, b) => a - b);

    for (const boxNo of sortedBoxNumbers) {
      const details = packageInfo.items[boxNo] || [];
      if (!details.length) continue;
      const boxDescription = packageDescriptionByBoxNumber.get(boxNo);
      const boxLabel =
        showPackageLabelInInvoice && boxDescription
          ? `BOX NO ${boxNo} - ${boxDescription}`
          : `BOX NO ${boxNo}`;

      // BOX row (merged)
      merge(`A${r}`, `G${r}`);
      set(`A${r}`, boxLabel, {
        font: font({ bold: true }),
        alignment: { horizontal: "center", vertical: "middle" },
        border: thinBorder,
      });
      ws.getRow(r).height = 20;
      r++;

      for (const item of details) {
        const serial = item?.serialNumber ? `${item.serialNumber}.` : "";
        const particular = (item?.particular || "").toUpperCase();
        const unitType = (item?.unitType || "").toUpperCase();
        const qty = Number(item?.quantity || 0);
        const rate = Number(item?.unitRate || 0);
        const subtotal = rate * qty;

        const row = ws.getRow(r);
        row.height = 22;

        const rowValues: Array<CellValue> = [
          serial,
          particular,
          "", // custom commodity code (blank in your PDF)
          unitType,
          qty,
          rate,
          subtotal,
        ];

        rowValues.forEach((val, idx) => {
          const cell = ws.getCell(r, idx + 1);
          cell.value = val;

          const isNumberCol = idx === 4 || idx === 5 || idx === 6;
          cell.style = {
            font: font(),
            alignment: {
              vertical: "middle",
              horizontal:
                idx === 0 ? "left" : idx === 4 ? "center" : isNumberCol ? "right" : "left",
              wrapText: true,
            },
            border: thinBorder,
            numFmt: idx === 5 || idx === 6 ? "0.00" : undefined,
          };
        });

        r++;
      }
    }

    // TOTAL row
    ws.getRow(r).height = 22;
    merge(`A${r}`, `D${r}`);
    set(`A${r}`, "TOTAL", {
      font: font({ bold: true }),
      alignment: { vertical: "middle", horizontal: "left" },
      border: thinBorder,
    });

    const totalQty = Number(packageInfo.totalQty || 0);
    const totalPrice = Number(packageInfo.totalPrice || 0);

    set(`E${r}`, totalQty, {
      font: font({ bold: true }),
      alignment: { vertical: "middle", horizontal: "center" },
      border: thinBorder,
    });

    set(`F${r}`, "", { border: thinBorder });
    set(`G${r}`, `${currency} ${totalPrice}`, {
      font: font({ bold: true }),
      alignment: { vertical: "middle", horizontal: "right" },
      border: thinBorder,
    });

    r += 2;

    // IN WORDS
    merge(`A${r}`, `G${r}`);
    set(`A${r}`, `IN WORDS: ${currency} ${(toWords(totalPrice) || "").toUpperCase()} ONLY`, {
      font: font({ bold: true }),
      alignment: { horizontal: "left" },
    });
    r += 2;

    // NOTES
    set(`A${r}`, "NOTES", { font: font({ bold: true }) });
    r++;

    merge(`A${r}`, `G${r}`);
    set(`A${r}`, `COUNTRY OF ORIGIN: ${(order?.sourceCountry || "").toUpperCase()}`, {});
    r++;

    merge(`A${r}`, `G${r}`);
    set(`A${r}`, (invoiceDetails?.note || "").toUpperCase(), {});
    r++;

    merge(`A${r}`, `G${r}`);
    const termsCell = ws.getCell(`A${r}`);
    termsCell.value = "TERMS OF DELIVERY: PREPAID";
    termsCell.font = font({ bold: true });
    r += 2;

    // Stamp lines (like PDF bottom)
    // Left line
    merge(`A${r}`, `C${r}`);
    set(`A${r}`, "", {
      border: { top: { style: "thin", color: { argb: "FFD0D0D0" } } } as any,
    });

    // Right line + label
    merge(`E${r}`, `G${r}`);
    set(`E${r}`, "", {
      border: { top: { style: "thin", color: { argb: "FFD0D0D0" } } } as any,
    });

    r++;
    merge(`E${r}`, `G${r}`);
    set(`E${r}`, "COMPANY STAMP", {
      font: font({ bold: true, color: { argb: "FF4B5563" } }),
      alignment: { horizontal: "right" },
    });

    // Print area to keep it single page
    ws.pageSetup.printArea = `A1:G${r}`;

    // Optional: freeze header area (nice UX, doesn’t affect printing)
    ws.views = [{ state: "frozen", xSplit: 0, ySplit: headerRow }];

    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    const fileName = `invoice-${order?.wayBillNumber || "report"}.xlsx`;
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  } finally {
    setIsExporting(false);
  }
};
