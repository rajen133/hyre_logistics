import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { EmptyMessageComponent } from "components";
import { Api } from "services";
import { ApiUrl, PageLinks } from "constant";
import ActiveShipmentMobileCard from "./ActiveShipmentMobileCard";
import { IHomeActiveShipment } from "../helpers";

const ACTIVE_SHIPMENT_LIMIT = 3;

function ActiveShipmentsSection() {
  const { getApi } = useMemo(() => Api(), []);
  const [shipments, setShipments] = useState<IHomeActiveShipment[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    void (async () => {
      try {
        setIsLoading(true);
        const res = await getApi(ApiUrl.package.get_homeActive, {
          limit: ACTIVE_SHIPMENT_LIMIT,
        });
        if (!isMounted) return;
        setShipments(Array.isArray(res?.data) ? res.data : []);
      } catch (error) {
        if (!isMounted) return;
        setShipments([]);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    })();

    return () => {
      isMounted = false;
    };
  }, [getApi]);

  if (!isLoading && shipments.length === 0) {
    return null;
  }

  return (
    <section className="mt-2 mb-4 space-y-5">
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-xl font-bold text-primary">Active Shipments</h2>
        <Link
          to={PageLinks.activity.list}
          className="pt-1 text-xs font-bold uppercase tracking-wider text-blue-600"
        >
          View All
        </Link>
      </div>

      {isLoading ? (
        <div className="space-y-5">
          {Array.from({ length: ACTIVE_SHIPMENT_LIMIT }).map((_, key) => (
            <div key={key} className="h-[184px] animate-pulse rounded-xl bg-white shadow-sm" />
          ))}
        </div>
      ) : shipments.length ? (
        <div className="space-y-5">
          {shipments.map((shipment) => (
            <ActiveShipmentMobileCard key={shipment.packageId} shipment={shipment} />
          ))}
        </div>
      ) : (
        <div className="rounded-[28px] border border-ash-100 bg-white">
          <EmptyMessageComponent message="No active shipments right now." />
        </div>
      )}
    </section>
  );
}

export default ActiveShipmentsSection;
