import { describe, expect, it } from "vitest";
import { FITTab } from "constant";
import { buildTabPayload, FITFormik, getOrderRateId } from "./helpers";

describe("order helpers", () => {
  it("extracts a courier rate id from either a string or detail object", () => {
    expect(getOrderRateId("rate-123")).toBe("rate-123");
    expect(
      getOrderRateId({
        _id: "rate-456",
        deliveryType: "delivery-1",
      })
    ).toBe("rate-456");
    expect(getOrderRateId(undefined)).toBe("");
  });

  it("normalizes edit form initial values to keep rateID as a string", () => {
    const initialValues = FITFormik.initialValues({
      rateID: { _id: "rate-789", carrierId: "carrier-1" },
    });

    expect(initialValues.rateID).toBe("rate-789");
  });

  it("submits only the courier rate id in order payloads", () => {
    const payload: any = buildTabPayload(FITTab.ORDER, {
      _id: "order-1",
      rateID: {
        _id: "rate-111",
        carrierId: "carrier-1",
        deliveryType: "delivery-1",
      },
      deliveryType: { _id: "delivery-1", name: "Standard" },
      shipper: {},
      consignee: { address: {} },
      isDox: false,
    } as any);

    expect(payload.rateID).toBe("rate-111");
    expect(payload.deliveryType).toBe("delivery-1");
  });
});
