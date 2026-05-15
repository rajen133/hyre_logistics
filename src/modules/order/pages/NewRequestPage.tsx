import React, { useContext, useEffect, useRef, useState } from "react";
import {
  TransitTimeIcon,
  StarIcon,
  EmptyMessageComponent,
  MyButton,
  MyInput,
  MyModal,
  PageTemplate,
  ViewFile,
  CourierIcon,
} from "components";
import { Form, Formik, useFormikContext } from "formik";
import { getDeliveryDaysLabel, OrderFormik } from "../helpers";
import { useHyreAnalytics, useAuthorization, useQueryParams, useScreenSize } from "hooks";
import {
  AppIconType,
  CountryType,
  IBidding,
  IRatePriorityServiceRegionGroup,
  IRatePriorityServiceRegionZone,
  IUserPackageOrderPayload,
  QueryNames,
  UserType,
  IRestrictedItem,
} from "interfaces";
import {
  ConsigneeForm,
  DeliveryDescriptionField,
  LocationSortControl,
  ManageConsigneeDetails,
  PickupDetailsForm,
  ShipperPhoneSuggestions,
  SourceDestinationCountryForm,
  RestrictedItemsDrawer,
  usePhoneSuggestions,
} from "../components";
import { commaSeparator, getAddressHandler } from "utils";
import { OrderContext, useAppContext } from "context";
import { ApiUrl, PageLinks } from "constant";
import { useSearchParams } from "react-router-dom";
import { Api } from "services";
import { ConsigneeValidationSchema } from "../formikValues";
import {
  buildManualServiceRegionSelection,
  EMPTY_SERVICE_REGION_SELECTION,
  LocationPermissionModalState,
  ServiceRegionSelection,
} from "../locationSort.helpers";

function FormContent({
  isSearched,
  setSearched,
  selectedRateId,
  setSelectedRateId,
}: {
  isSearched: boolean;
  setSearched: React.Dispatch<React.SetStateAction<boolean>>;
  selectedRateId: string | null;
  setSelectedRateId: React.Dispatch<React.SetStateAction<string | null>>;
}) {
  const { values } = useFormikContext<IUserPackageOrderPayload>();
  return (
    <Form
      className={
        "grid sm:grid-cols-[400px_auto] grid-cols-1 sm:h-full overflow-y-scroll hide-scrollbar sm:gap-10 gap-5"
      }
    >
      <div className={""}>
        <OrderDetails isSearched={isSearched} setSearch={setSearched} />
      </div>
      {isSearched && values.itemsCustomer?.[0]?.weight > 0 && (
        <BiddingList
          isSearched={isSearched}
          selectedRateId={selectedRateId}
          setSelectedRateId={setSelectedRateId}
        />
      )}
    </Form>
  );
}

function NewRequestPage() {
  const { requestOrderHandler } = useContext(OrderContext);
  const { goToActivityDetails } = useQueryParams();
  const { userDetails } = useAppContext();
  const { trackOrderSubmitted, trackOrderSubmissionFailed } = useHyreAnalytics();
  const { currentRole } = useAuthorization();
  const isUser = currentRole === UserType.USER;
  const { isSmScreen } = useScreenSize();
  const [isSearched, setSearched] = useState(false);
  const [selectedRateId, setSelectedRateId] = useState<string | null>(null);
  const [query] = useSearchParams();
  const srcCountry: any = query.get(QueryNames.SOURCE);
  const destCountry: any = query.get(QueryNames.DESTINATION);

  const onSubmit = async (values: any) => {
    const payload = {
      ...values,
      rateID: selectedRateId || undefined,
    };
    await requestOrderHandler(payload, {
      onSuccess: async (res) => {
        trackOrderSubmitted({
          vendorId: values?.vendor,
          sourceCountry: values?.sourceCountry,
          destinationCountry: values?.destinationCountry,
          orderId: isUser ? res?.activity : res?._id,
          courierRateID: selectedRateId || undefined,
        });
        goToActivityDetails(isUser ? res?.activity : res?._id);
      },
      onError: async (error) => {
        trackOrderSubmissionFailed({
          vendorId: values?.vendor,
          sourceCountry: values?.sourceCountry,
          destinationCountry: values?.destinationCountry,
          courierRateID: selectedRateId || undefined,
          errorCode: error?.message || error?.data?.join(", "),
        });
      },
    });
  };

  return (
    <PageTemplate backLink={isSmScreen && PageLinks.dashboard.list}>
      <Formik
        enableReinitialize
        initialValues={OrderFormik.initialValues({
          sourceCountry: srcCountry,
          destinationCountry: destCountry,
          shipper: {
            name: userDetails?.name?.first,
            email: userDetails?.email,
          },
        })}
        validationSchema={OrderFormik.validationSchema}
        onSubmit={onSubmit}
      >
        <FormContent
          isSearched={isSearched}
          setSearched={setSearched}
          selectedRateId={selectedRateId}
          setSelectedRateId={setSelectedRateId}
        />
      </Formik>
    </PageTemplate>
  );
}

function BiddingList({
  isSearched,
  selectedRateId,
  setSelectedRateId,
}: {
  isSearched?: boolean;
  selectedRateId: string | null;
  setSelectedRateId: React.Dispatch<React.SetStateAction<string | null>>;
}) {
  const { values, setFieldValue } = useFormikContext<IUserPackageOrderPayload>();
  const { trackOrderCourierSelected } = useHyreAnalytics();
  const { isSmScreen } = useScreenSize();
  const { getBiddingHandler, isBiddingLoading, biddingLists } = useContext(OrderContext);
  const [searchParams, setSearchParams] = useSearchParams();
  const rateParam = searchParams.get(QueryNames.RATE) || "";
  const sortingBy = searchParams.get(QueryNames.SORTING_BY) || "PRICE";
  const locationModeParam = searchParams.get(QueryNames.LOCATION_MODE) || "";
  const locationIdParam = searchParams.get(QueryNames.LOCATION_ID) || "";
  const prevCountryRef = useRef<{ source?: string; destination?: string }>({});
  const isRestoringMyLocationRef = useRef(false);
  const api = useRef(Api()).current;
  const { getApi } = api;
  const [serviceRegionGroups, setServiceRegionGroups] = useState<IRatePriorityServiceRegionGroup[]>(
    []
  );
  const [selectedServiceRegion, setSelectedServiceRegion] = useState<ServiceRegionSelection>(
    EMPTY_SERVICE_REGION_SELECTION
  );
  const [isServiceRegionLoading, setIsServiceRegionLoading] = useState(false);
  const [hasResolvedServiceRegions, setHasResolvedServiceRegions] = useState(false);
  const [expandedRegionId, setExpandedRegionId] = useState<string | null>(null);
  const [isServiceRegionPickerOpen, setIsServiceRegionPickerOpen] = useState(false);
  const [isPermissionPromptOpen, setIsPermissionPromptOpen] = useState(false);
  const [locationModalState, setLocationModalState] = useState<LocationPermissionModalState>(null);
  const [isResolvingMyLocation, setIsResolvingMyLocation] = useState(false);
  const [restrictedGroups, setRestrictedGroups] = useState<
    {
      groupId?: string;
      groupName: string;
      groupDescription?: string;
      items: IRestrictedItem[];
    }[]
  >([]);
  const [restrictedDrawerOpen, setRestrictedDrawerOpen] = useState(false);

  const getBidKey = (bid?: Partial<IBidding>) => {
    if (!bid) return "";
    const vendorId = bid?.vendor?._id ?? "vendor";
    const deliveryTypeId = bid?.deliveryOptions?.deliveryType?._id ?? "delivery";
    const rateSlabId = bid?.deliveryOptions?.rateSlab?._id;
    if (rateSlabId) {
      return `${vendorId}-${deliveryTypeId}-${rateSlabId}`;
    }
    const minKg = bid?.deliveryOptions?.rateSlab?.minKG ?? "min";
    const maxKg = bid?.deliveryOptions?.rateSlab?.maxKG ?? "max";
    const totalCharge = bid?.deliveryOptions?.totalCharge ?? "charge";
    return `${vendorId}-${deliveryTypeId}-${minKg}-${maxKg}-${totalCharge}`;
  };
  const getCourierRateId = (bid?: Partial<IBidding>) => {
    if (!bid) return "";
    return (
      (bid as any)?.courierRateId ||
      (bid as any)?.courierRate?._id ||
      (bid?.deliveryOptions as any)?.courierRateId ||
      (bid?.deliveryOptions as any)?.courierRate?._id ||
      (bid?.deliveryOptions as any)?.courierRate ||
      (bid?.deliveryOptions?.rateSlab as any)?.courierRateId ||
      (bid?.deliveryOptions?.rateSlab as any)?.courierRate?._id ||
      ""
    );
  };
  const getRateId = (bid?: Partial<IBidding>) =>
    getCourierRateId(bid) ||
    (bid as any)?._id ||
    `${bid?.vendor?._id || "vendor"}-${bid?.deliveryOptions?.deliveryType?._id || "delivery"}` ||
    getBidKey(bid);
  const selectedBid = biddingLists?.find((e) => getRateId(e) === selectedRateId);
  const normalizeRestrictedGroups = (data: any) => {
    if (!data) return [];
    const rawList = Array.isArray(data)
      ? data
      : data?.groups || data?.docs || data?.data || data?.restrictedItems || data?.items;
    const list = Array.isArray(rawList) ? rawList : data?.group || data?.items ? [data] : [];

    return list
      .map((entry) => {
        const group = entry?.group || entry?.restrictedGroup || entry?.groupDetails;
        const groupName = group?.name || entry?.groupName || entry?.name;
        const groupDescription = group?.description || entry?.description;
        const groupId = group?._id || entry?.groupId || entry?._id;
        const items = entry?.items || entry?.restrictedItems || entry?.itemsList || [];
        return {
          groupId,
          groupName: groupName || "Restricted Items",
          groupDescription,
          items: Array.isArray(items) ? items : [],
        };
      })
      .filter((entry) => entry?.groupName);
  };
  const selectedCourierRateId = selectedBid ? getCourierRateId(selectedBid) : "";

  const updateSearchParams = (updates: Record<string, string | null | undefined>) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        Object.entries(updates).forEach(([key, value]) => {
          if (!value) {
            next.delete(key);
          } else {
            next.set(key, value);
          }
        });
        if (next.toString() === prev.toString()) {
          return prev;
        }
        return next;
      },
      { replace: true }
    );
  };

  const clearLocationQueryState = (nextSortingBy?: string) => {
    updateSearchParams({
      [QueryNames.SORTING_BY]: nextSortingBy,
      [QueryNames.LOCATION_MODE]: null,
      [QueryNames.LOCATION_ID]: null,
    });
  };

  const shouldUseLocationContext = sortingBy === "LOCATION";
  const isLocationContextResolved =
    !shouldUseLocationContext ||
    selectedServiceRegion.mode === "manual" ||
    selectedServiceRegion.mode === "my-location";

  useEffect(() => {
    const weight = values?.itemsCustomer?.[0]?.weight;
    if (isSearched && weight > 0 && isLocationContextResolved) {
      getBiddingHandler(values?.sourceCountry, values?.destinationCountry, weight, {
        sortingBy,
        locationID:
          shouldUseLocationContext && selectedServiceRegion.mode === "manual"
            ? selectedServiceRegion.locationID
            : undefined,
        userLatitude:
          shouldUseLocationContext && selectedServiceRegion.mode === "my-location"
            ? selectedServiceRegion.userLatitude
            : undefined,
        userLongitude:
          shouldUseLocationContext && selectedServiceRegion.mode === "my-location"
            ? selectedServiceRegion.userLongitude
            : undefined,
      });
    }
  }, [
    isSearched,
    sortingBy,
    selectedServiceRegion,
    values?.sourceCountry,
    values?.destinationCountry,
    values?.itemsCustomer?.[0]?.weight,
    isLocationContextResolved,
  ]);
  useEffect(() => {
    if (sortingBy === "LOCATION") return;
    isRestoringMyLocationRef.current = false;
    setIsServiceRegionPickerOpen(false);
    setIsPermissionPromptOpen(false);
    setLocationModalState(null);
    setSelectedServiceRegion(EMPTY_SERVICE_REGION_SELECTION);
  }, [sortingBy]);

  useEffect(() => {
    let isMounted = true;

    const loadServiceRegions = async () => {
      if (!values?.destinationCountry) {
        if (isMounted) {
          setServiceRegionGroups([]);
          setExpandedRegionId(null);
          setSelectedServiceRegion(EMPTY_SERVICE_REGION_SELECTION);
          setHasResolvedServiceRegions(false);
        }
        return;
      }

      try {
        if (isMounted) {
          setHasResolvedServiceRegions(false);
          setIsServiceRegionLoading(true);
        }
        const res = await getApi(ApiUrl.ratePriority.get_serviceRegions, {
          destinationCountry: values.destinationCountry,
        });
        const regions = (
          Array.isArray(res?.data) ? res.data : []
        ) as IRatePriorityServiceRegionGroup[];

        if (!isMounted) return;

        setServiceRegionGroups(regions);
        setExpandedRegionId((prev) => prev || regions[0]?._id || null);
        setSelectedServiceRegion((prev) => {
          if (prev.mode === "manual") {
            const matchedGroup = regions.find((group) =>
              group.zones.some((zone) => zone._id === prev.locationID)
            );
            const matchedZone = matchedGroup?.zones.find((zone) => zone._id === prev.locationID);

            if (matchedGroup && matchedZone) {
              return buildManualServiceRegionSelection(matchedGroup, matchedZone);
            }
          }
          if (prev.mode === "my-location") {
            return prev;
          }
          return EMPTY_SERVICE_REGION_SELECTION;
        });
      } catch (error) {
        if (isMounted) {
          setServiceRegionGroups([]);
          setExpandedRegionId(null);
          setSelectedServiceRegion(EMPTY_SERVICE_REGION_SELECTION);
        }
      } finally {
        if (isMounted) {
          setIsServiceRegionLoading(false);
          setHasResolvedServiceRegions(true);
        }
      }
    };

    void loadServiceRegions();

    return () => {
      isMounted = false;
    };
  }, [values?.destinationCountry]);
  useEffect(() => {
    if (!shouldUseLocationContext) return;

    if (locationModeParam === "my-location") {
      if (selectedServiceRegion.mode === "my-location" || isRestoringMyLocationRef.current) {
        return;
      }
      isRestoringMyLocationRef.current = true;
      void openMyLocationPermission(true);
      return;
    }

    if (locationModeParam === "manual") {
      if (!locationIdParam) {
        clearLocationQueryState("PRICE");
        setLocationModalState({
          mode: "error",
          title: "Location selection missing",
          description:
            "The selected service region is missing from the URL. Choose a service zone again to sort by location.",
        });
        return;
      }

      if (!hasResolvedServiceRegions || isServiceRegionLoading) return;

      const matchedGroup = serviceRegionGroups.find((group) =>
        group.zones.some((zone) => zone._id === locationIdParam)
      );
      const matchedZone = matchedGroup?.zones.find((zone) => zone._id === locationIdParam);

      if (!matchedGroup || !matchedZone) {
        clearLocationQueryState("PRICE");
        setLocationModalState({
          mode: "error",
          title: "Service region unavailable",
          description: serviceRegionGroups.length
            ? "The saved service zone is no longer available for this destination. Choose another zone or use My Location."
            : "No service zones are available for this destination right now. Try My Location or switch back to Cheapest/Fastest.",
        });
        return;
      }

      if (
        selectedServiceRegion.mode !== "manual" ||
        selectedServiceRegion.locationID !== matchedZone._id
      ) {
        setSelectedServiceRegion(buildManualServiceRegionSelection(matchedGroup, matchedZone));
      }
      return;
    }

    clearLocationQueryState("PRICE");
  }, [
    shouldUseLocationContext,
    locationModeParam,
    locationIdParam,
    hasResolvedServiceRegions,
    isServiceRegionLoading,
    serviceRegionGroups,
    selectedServiceRegion,
  ]);
  useEffect(() => {
    if (!selectedRateId && values?.vendor && values?.deliveryType) {
      const fallbackBid = biddingLists?.find(
        (bid) =>
          bid?.vendor?._id === values?.vendor &&
          bid?.deliveryOptions?.deliveryType?._id === values?.deliveryType
      );
      if (fallbackBid) {
        setSelectedRateId(getRateId(fallbackBid));
      }
    }
  }, [biddingLists, selectedRateId, values?.vendor, values?.deliveryType]);
  useEffect(() => {
    if (!values?.sourceCountry && !values?.destinationCountry) return;
    const prev = prevCountryRef.current;
    const sourceChanged = prev.source && prev.source !== values?.sourceCountry;
    const destinationChanged = prev.destination && prev.destination !== values?.destinationCountry;
    if (sourceChanged || destinationChanged) {
      setSelectedRateId(null);
      updateSearchParams({
        [QueryNames.RATE]: null,
      });
    }
    prevCountryRef.current = {
      source: values?.sourceCountry,
      destination: values?.destinationCountry,
    };
  }, [values?.sourceCountry, values?.destinationCountry]);
  useEffect(() => {
    if (!rateParam) return;
    const matchedBid = biddingLists?.find((bid) => getRateId(bid) === rateParam);
    if (matchedBid) {
      setSelectedRateId(getRateId(matchedBid));
      return;
    }
    if (selectedRateId) {
      setSelectedRateId(null);
    }
    updateSearchParams({
      [QueryNames.RATE]: null,
    });
  }, [rateParam, biddingLists]);
  useEffect(() => {
    if (!selectedRateId) return;
    updateSearchParams({
      [QueryNames.RATE]: selectedRateId,
    });
  }, [selectedRateId]);
  useEffect(() => {
    const fetchRestrictedItems = async () => {
      if (!selectedCourierRateId) {
        setRestrictedGroups([]);
        setRestrictedDrawerOpen(false);
        return;
      }
      try {
        const res = await getApi(ApiUrl.courierRate.get_restrictedItems(selectedCourierRateId));
        const data = res?.data ?? res;
        setRestrictedGroups(normalizeRestrictedGroups(data));
      } catch (err) {
        setRestrictedGroups([]);
      }
    };
    fetchRestrictedItems();
  }, [selectedCourierRateId]);

  const showLocationErrorModal = (description: string) => {
    setIsPermissionPromptOpen(false);
    setLocationModalState({
      mode: "error",
      title: "Location access unavailable",
      description,
    });
  };

  const requestMyLocation = (fromRestore = false) => {
    if (!navigator.geolocation) {
      if (fromRestore) {
        clearLocationQueryState("PRICE");
      }
      isRestoringMyLocationRef.current = false;
      showLocationErrorModal("This device or browser does not support location access.");
      return;
    }

    setIsResolvingMyLocation(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setSelectedServiceRegion({
          mode: "my-location",
          label: "My Location",
          userLatitude: position.coords.latitude,
          userLongitude: position.coords.longitude,
        });
        updateSearchParams({
          [QueryNames.SORTING_BY]: "LOCATION",
          [QueryNames.LOCATION_MODE]: "my-location",
          [QueryNames.LOCATION_ID]: null,
        });
        setIsPermissionPromptOpen(false);
        setLocationModalState(null);
        setIsResolvingMyLocation(false);
        isRestoringMyLocationRef.current = false;
      },
      (error) => {
        setIsResolvingMyLocation(false);
        if (fromRestore) {
          clearLocationQueryState("PRICE");
        }
        isRestoringMyLocationRef.current = false;
        if (error.code === error.PERMISSION_DENIED) {
          showLocationErrorModal(
            "Location permission is blocked. Enable location access for this site in your browser settings and try again."
          );
          return;
        }
        showLocationErrorModal("Unable to access your current location. Please try again.");
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000,
      }
    );
  };

  const openMyLocationPermission = async (fromRestore = false) => {
    if (isSmScreen) {
      setIsServiceRegionPickerOpen(false);
    }

    if (!navigator.geolocation) {
      if (fromRestore) {
        clearLocationQueryState("PRICE");
      }
      isRestoringMyLocationRef.current = false;
      showLocationErrorModal("This device or browser does not support location access.");
      return;
    }

    if (!navigator.permissions?.query) {
      if (fromRestore) {
        clearLocationQueryState("PRICE");
        isRestoringMyLocationRef.current = false;
        showLocationErrorModal(
          "Location must be fetched again after refresh. Tap My Location to continue sorting by your current position."
        );
        return;
      }
      setLocationModalState({
        mode: "permission",
        title: "Use your current location?",
        description:
          "Allow location access to use My Location in shipment results. Your device will show the browser permission prompt after this step.",
      });
      setIsPermissionPromptOpen(true);
      return;
    }

    try {
      const permissionStatus = await navigator.permissions.query({
        name: "geolocation" as PermissionName,
      });

      if (permissionStatus.state === "granted") {
        requestMyLocation(fromRestore);
        return;
      }

      if (permissionStatus.state === "denied") {
        if (fromRestore) {
          clearLocationQueryState("PRICE");
          isRestoringMyLocationRef.current = false;
        }
        showLocationErrorModal(
          "Location permission is blocked. Enable location access for this site in your browser settings and try again."
        );
        return;
      }

      if (fromRestore) {
        clearLocationQueryState("PRICE");
        isRestoringMyLocationRef.current = false;
        showLocationErrorModal(
          "Location must be confirmed again after refresh. Tap My Location to continue sorting by your current position."
        );
        return;
      }

      setLocationModalState({
        mode: "permission",
        title: "Use your current location?",
        description:
          "Allow location access to use My Location in shipment results. Your device will show the browser permission prompt after this step.",
      });
      setIsPermissionPromptOpen(true);
    } catch (error) {
      if (fromRestore) {
        clearLocationQueryState("PRICE");
        isRestoringMyLocationRef.current = false;
        showLocationErrorModal(
          "Location status could not be verified after refresh. Tap My Location to continue sorting by your current position."
        );
        return;
      }
      setLocationModalState({
        mode: "permission",
        title: "Use your current location?",
        description:
          "Allow location access to use My Location in shipment results. Your device will show the browser permission prompt after this step.",
      });
      setIsPermissionPromptOpen(true);
    }
  };

  const selectManualRegion = (
    group: IRatePriorityServiceRegionGroup,
    item: IRatePriorityServiceRegionZone
  ) => {
    setSelectedServiceRegion(buildManualServiceRegionSelection(group, item));
    updateSearchParams({
      [QueryNames.SORTING_BY]: "LOCATION",
      [QueryNames.LOCATION_MODE]: "manual",
      [QueryNames.LOCATION_ID]: item._id,
    });
    setIsServiceRegionPickerOpen(false);
  };

  const toggleLocationPanel = () => {
    setIsServiceRegionPickerOpen((prev) => !prev);
  };

  const selectSortOption = (value: string) => {
    if (value === "LOCATION") {
      updateSearchParams({
        [QueryNames.SORTING_BY]: value,
      });
      return;
    }

    clearLocationQueryState(value);
  };

  const closeLocationPanel = () => {
    setIsServiceRegionPickerOpen(false);
  };

  const closeLocationPermissionPrompt = () => {
    setIsPermissionPromptOpen(false);
    setLocationModalState(null);
  };

  const handleOpenMyLocationPermission = () => {
    void openMyLocationPermission();
  };

  const handleRequestMyLocation = () => {
    requestMyLocation();
  };

  const toggleExpandedRegion = (regionId: string) => {
    setExpandedRegionId((prev) => (prev === regionId ? null : regionId));
  };

  return (
    <div className="relative flex h-full flex-col gap-2 overflow-y-scroll hide-scrollbar">
      <div className="flex w-full flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between mb-3">
        <span className={"font-bold text-2xl"}>Choose Courier Company</span>
        <LocationSortControl
          sortingBy={sortingBy}
          isSmScreen={isSmScreen}
          serviceRegionGroups={serviceRegionGroups}
          selectedServiceRegion={selectedServiceRegion}
          isServiceRegionLoading={isServiceRegionLoading}
          expandedRegionId={expandedRegionId}
          isServiceRegionPickerOpen={isServiceRegionPickerOpen}
          isPermissionPromptOpen={isPermissionPromptOpen}
          locationModalState={locationModalState}
          isResolvingMyLocation={isResolvingMyLocation}
          onToggleLocationPanel={toggleLocationPanel}
          onCloseLocationPanel={closeLocationPanel}
          onSelectSortOption={selectSortOption}
          onOpenMyLocationPermission={handleOpenMyLocationPermission}
          onRequestMyLocation={handleRequestMyLocation}
          onClosePermissionPrompt={closeLocationPermissionPrompt}
          onToggleRegion={toggleExpandedRegion}
          onSelectManualRegion={selectManualRegion}
        />
      </div>

      <div
        className={`flex h-full flex-col gap-2 overflow-y-scroll ${
          selectedBid ? "pb-[220px] sm:pb-6" : ""
        }`}
      >
        {isBiddingLoading ? (
          new Array(5).fill("").map((e, key) => {
            return <VendorCard key={key} isLoading />;
          })
        ) : biddingLists?.length < 1 ? (
          <EmptyMessageComponent message={"No courier company found"} />
        ) : (
          biddingLists?.map((e, key) => (
            <VendorCard
              onClick={async () => {
                const nextCourierRateID = getCourierRateId(e) || getRateId(e);
                setSelectedRateId(getRateId(e));
                await setFieldValue("vendor", e?.vendor?._id);
                await setFieldValue("deliveryType", e?.deliveryOptions?.deliveryType?._id);
                trackOrderCourierSelected({
                  vendorId: e?.vendor?._id,
                  sourceCountry: values?.sourceCountry,
                  destinationCountry: values?.destinationCountry,
                  courierRateID: nextCourierRateID,
                });
              }}
              isSelected={getRateId(e) === selectedRateId}
              details={e}
              key={key}
            />
          ))
        )}
      </div>
      {selectedBid && (
        <SelectedBidCard
          selectedBid={selectedBid}
          restrictedGroups={restrictedGroups}
          onOpenRestricted={() => setRestrictedDrawerOpen(true)}
          destinationCountry={values?.destinationCountry}
        />
      )}
      <RestrictedItemsDrawer
        open={restrictedDrawerOpen}
        onClose={() => setRestrictedDrawerOpen(false)}
        restrictedGroups={restrictedGroups}
      />
    </div>
  );
}

function RequestCheckoutModal({ destinationCountry }: { destinationCountry: CountryType }) {
  const { values, handleSubmit, errors } = useFormikContext<IUserPackageOrderPayload>();
  const {
    trackConsigneeFilled,
    trackConsigneeFilledStarted,
    trackShipperFilled,
    trackShipperFilledStarted,
  } = useHyreAnalytics();
  const { currentRole } = useAuthorization();
  const [openCheckout, setCheckout] = useState(false);
  const [openReceiver, setReceiver] = useState(false);
  const isUser = currentRole === UserType.USER;
  const { preload } = usePhoneSuggestions({ enabled: isUser, autoFetch: false });
  const hasTrackedConsigneeStartRef = useRef(false);
  const hasTrackedShipperStartRef = useRef(false);
  const filledReceiverDetails = ConsigneeValidationSchema.isValidSync(
    { consignee: values?.consignee },
    { abortEarly: false }
  );
  const canContinue = !errors?.itemsCustomer || errors?.itemsCustomer?.length == 0;

  const openCheckoutModal = async () => {
    if (!hasTrackedShipperStartRef.current) {
      trackShipperFilledStarted({
        sourceCountry: values?.sourceCountry,
        destinationCountry: values?.destinationCountry,
      });
      hasTrackedShipperStartRef.current = true;
    }
    if (isUser) {
      await preload({ forceRefresh: true });
    }
    setCheckout(true);
  };

  const openReceiverModal = () => {
    if (!hasTrackedConsigneeStartRef.current) {
      trackConsigneeFilledStarted({
        sourceCountry: values?.sourceCountry,
        destinationCountry: values?.destinationCountry,
      });
      hasTrackedConsigneeStartRef.current = true;
    }
    setReceiver(true);
  };

  return (
    <>
      <MyButton
        disabled={!canContinue}
        onClick={() => {
          if (filledReceiverDetails) {
            void openCheckoutModal();
            return;
          }

          openReceiverModal();
        }}
        name="Continue"
        color="default"
      />
      {openCheckout && (
        <MyModal title={"Checkout"} onCancel={() => setCheckout(false)}>
          <div className={"flex flex-col gap-2"}>
            <div className={"flex flex-col gap-1"}>
              <span>Receiver / Consignee</span>
              <ManageConsigneeDetails />
            </div>
            <div className={"flex flex-col gap-2"}>
              <span className={"text-lg font-medium"}>Pickup Details</span>
              <MyInput
                isRequired
                inputType={"phone"}
                name={"shipper.phone"}
                phoneCountry={values?.sourceCountry}
                allowPhoneCountryPrefix={false}
                label={"Phone number"}
                placeholder={"Phone number"}
              />{" "}
              <ShipperPhoneSuggestions
                country={values?.sourceCountry}
                enabled={isUser}
                showSkeletonWhileLoading
              />
              <MyInput
                isRequired
                name={"shipper.address"}
                label={"Address"}
                placeholder={"Address"}
              />
              <PickupDetailsForm hidePackageDetails />
            </div>
            <MyButton
              name={"Confirm"}
              onClick={() => {
                if (values?.shipper?.name && values?.shipper?.phone && values?.shipper?.address) {
                  trackShipperFilled({
                    sourceCountry: values?.sourceCountry,
                    destinationCountry: values?.destinationCountry,
                  });
                }
                handleSubmit();
              }}
              htmlType={"submit"}
            />
          </div>
        </MyModal>
      )}
      {openReceiver && (
        <MyModal title={"Receiver Details"} onCancel={() => setReceiver(false)}>
          <div className={"flex flex-col gap-2"}>
            <ConsigneeForm country={destinationCountry ?? CountryType.NEPAL} />
            <MyButton
              disabled={!filledReceiverDetails}
              name={"Continue"}
              htmlType={"button"}
              onClick={() => {
                trackConsigneeFilled({
                  sourceCountry: values?.sourceCountry,
                  destinationCountry: values?.destinationCountry,
                });
                setReceiver(false);
                void openCheckoutModal();
              }}
            />
          </div>
        </MyModal>
      )}
    </>
  );
}

function OrderDetails({ isSearched, setSearch }: { isSearched?: boolean; setSearch?: any }) {
  const { getBiddingHandler } = useContext(OrderContext);
  const { values } = useFormikContext<IUserPackageOrderPayload>();
  const { trackOrderFlowStarted } = useHyreAnalytics();

  const weight = values?.itemsCustomer?.[0]?.weight;
  const normalizedWeight = typeof weight === "number" ? weight : Number(weight);

  const onSearch = async () => {
    if (!Number.isFinite(normalizedWeight) || normalizedWeight <= 0) return;
    trackOrderFlowStarted({
      sourceCountry: values?.sourceCountry,
      destinationCountry: values?.destinationCountry,
    });
    setSearch(true);
    const query = new URLSearchParams(window.location.search);
    const sortingBy = query.get(QueryNames.SORTING_BY) || "PRICE";
    const locationMode = query.get(QueryNames.LOCATION_MODE) || "";
    const locationID = query.get(QueryNames.LOCATION_ID) || undefined;
    if (sortingBy === "LOCATION" && locationMode === "my-location") {
      return;
    }
    await getBiddingHandler(values?.sourceCountry, values?.destinationCountry, normalizedWeight, {
      sortingBy,
      locationID: sortingBy === "LOCATION" && locationMode === "manual" ? locationID : undefined,
    });
  };
  const canSearch =
    values?.itemsCustomer?.length > 0 &&
    values?.itemsCustomer?.[0]?.description &&
    Number.isFinite(normalizedWeight) &&
    normalizedWeight > 0;

  return (
    <div className={"flex flex-col gap-4"}>
      {/*  selection of country and weight*/}
      <span className={"font-bold text-xl"}>Get a delivery</span>
      <div className={"flex flex-col gap-2"}>
        <SourceDestinationCountryForm onlyCountry />
        <div className="flex flex-col gap-2">
          <span className="font-medium text-sm">
            What to deliver <span className="text-red-500">*</span>
          </span>
          <DeliveryDescriptionField />
        </div>
        <MyInput
          name="itemsCustomer.0.weight"
          inputType="number"
          allowHalfStepOnly
          label={"Approx. weight K.G."}
          placeholder="Courier approx. weight"
          isRequired
          inputMode={"numeric"}
        />

        {!isSearched && (
          <MyButton
            disabled={!canSearch}
            name="Search"
            onClick={onSearch}
            htmlType={"button"}
            iconType={AppIconType.SEARCH}
          />
        )}
      </div>
    </div>
  );
}

const VendorCardSkeleton = () => {
  return (
    <div className="flex min-h-[138px] flex-col gap-3 rounded-2xl border border-ash-100 bg-bgPrimary p-4 shadow-[0_10px_28px_rgba(0,0,0,0.08)]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <div className="h-[44px] w-[44px] shrink-0 animate-pulse rounded-xl bg-ash-100" />
          <div className="flex min-w-0 flex-col gap-2">
            <div className="h-5 w-16 animate-pulse rounded-full bg-ash-100" />
            <div className="h-6 w-36 animate-pulse rounded-md bg-ash-100" />
            <div className="h-3 w-40 animate-pulse rounded-md bg-ash-100" />
          </div>
        </div>
        <div className="hidden shrink-0 flex-col gap-2 text-right sm:flex">
          <div className="h-3 w-20 animate-pulse rounded-md bg-ash-100" />
          <div className="h-7 w-24 animate-pulse rounded-md bg-ash-100" />
        </div>
      </div>
      <div className="flex w-full flex-wrap items-start justify-between gap-3">
        <div className="flex w-full min-w-0 flex-wrap items-center gap-3 pl-[56px] sm:w-auto">
          <div className="mt-1 flex min-w-0 items-center gap-2">
            <div className="h-6 w-6 shrink-0 animate-pulse rounded-sm bg-ash-100" />
            <div className="h-4 w-16 animate-pulse rounded-md bg-ash-100" />
          </div>
          <div className="h-4 w-28 animate-pulse rounded-md bg-ash-100" />
          <div className="h-4 w-12 animate-pulse rounded-md bg-ash-100" />
        </div>
        <div className="flex w-full shrink-0 flex-col gap-2 text-right sm:hidden sm:w-auto">
          <div className="ml-auto h-3 w-20 animate-pulse rounded-md bg-ash-100" />
          <div className="ml-auto h-7 w-24 animate-pulse rounded-md bg-ash-100" />
        </div>
      </div>
    </div>
  );
};

const VendorCard = ({
  details,
  isSelected,
  onClick,
  isLoading,
}: {
  details?: Partial<IBidding>;
  isSelected?: boolean;
  onClick?: any;
  isLoading?: boolean;
}) => {
  const carrierName =
    typeof details?.carrier === "string" ? details?.carrier : details?.carrier?.name;
  const carrierLogo = typeof details?.carrier === "string" ? undefined : details?.carrier?.logo;
  const min = details?.estimatedDeliveryTimeMin;
  const max = details?.estimatedDeliveryTimeMax;
  const rawRating = details?.currentAverageRating;
  const parsedRating =
    typeof rawRating === "number"
      ? rawRating
      : rawRating !== null && rawRating !== undefined
        ? Number(rawRating)
        : null;
  const rating =
    parsedRating === null || Number.isNaN(parsedRating)
      ? null
      : parsedRating === 0
        ? 5
        : parsedRating;

  const deliveryDaysLabel = getDeliveryDaysLabel({ min, max });

  if (isLoading) {
    return <VendorCardSkeleton />;
  }

  return (
    <div
      onClick={() => onClick()}
      className={`flex min-h-[138px] cursor-pointer flex-col gap-3 rounded-2xl border bg-bgPrimary p-4 shadow-[0_10px_28px_rgba(0,0,0,0.08)] transition ${
        isSelected
          ? "border-brandSecondary ring-1 ring-brandSecondary/20"
          : "border-ash-100 hover:border-ash-200"
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <div className="flex h-[44px] w-[44px] items-center justify-center rounded-xl bg-ash-50">
            <ViewFile
              canPreview={false}
              name={[details?.vendor?.logo]}
              className={"flex items-center justify-center max-h-[40px] max-w-[40px] rounded-lg"}
            />
          </div>
          <div className="flex flex-col gap-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-ash-200 bg-ash-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-primary">
                {details?.deliveryOptions?.deliveryType?.name}
              </span>

              {details?.vendor?.isFeatured && (
                <span className="rounded-full bg-brandSecondary px-2 py-0.5 text-[10px] font-semibold text-white">
                  Featured
                </span>
              )}
            </div>
            <span className="text-[15px] font-semibold text-primary sm:text-lg break-words">
              {details?.vendor?.legalName || details?.vendor?.name}
            </span>
            <div className="text-[11px] text-ash-500 break-words">
              {getAddressHandler(details?.vendor?.address)}
            </div>
          </div>
        </div>
        <div className="hidden flex-col text-right sm:flex shrink-0">
          <span className="text-[11px] text-lightGray">Starting from</span>
          <span className="text-lg font-semibold text-primary">
            NPR {commaSeparator(details?.deliveryOptions?.totalCharge)}
          </span>
        </div>
      </div>
      <div className="flex w-full flex-wrap items-start justify-between gap-3">
        <div className="flex w-full flex-wrap items-center gap-3 pl-[56px] text-xs font-semibold text-gray-600 sm:w-auto min-w-0">
          {carrierName && (
            <div className="text-xs text-gray-500 mt-1 flex items-center gap-2 min-w-0">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center">
                {carrierLogo ? (
                  <ViewFile
                    canPreview={false}
                    name={[carrierLogo]}
                    className={
                      "flex h-6 w-6 items-center justify-center !max-h-6 !max-w-6 !min-h-6 !min-w-6 rounded-sm object-contain"
                    }
                  />
                ) : (
                  <CourierIcon />
                )}
              </div>
              <span className="break-words min-w-0">{carrierName || "Carrier N/A"}</span>
            </div>
          )}
          {deliveryDaysLabel && (
            <div className="flex items-center gap-2 text-gray-700">
              <TransitTimeIcon />
              <span>{deliveryDaysLabel} Business Days</span>
            </div>
          )}
          {Number.isFinite(rating) && (
            <div className="flex items-center gap-2">
              <StarIcon className="text-yellow-600" />
              <span>{rating.toFixed(1)}</span>
            </div>
          )}
        </div>
        <div className="flex w-full flex-col text-right sm:hidden shrink-0 sm:w-auto">
          <span className="text-[11px] text-lightGray">Starting from</span>
          <span className="text-lg font-semibold text-primary">
            NPR {commaSeparator(details?.deliveryOptions?.totalCharge)}
          </span>
        </div>
      </div>
    </div>
  );
};

function SelectedBidCard({
  selectedBid,
  restrictedGroups,
  onOpenRestricted,
  destinationCountry,
}: {
  selectedBid: Partial<IBidding>;
  restrictedGroups: {
    groupId?: string;
    groupName: string;
    groupDescription?: string;
    items: IRestrictedItem[];
  }[];
  onOpenRestricted: () => void;
  destinationCountry: CountryType;
}) {
  const hasRestricted = restrictedGroups?.length > 0;
  return (
    <div className="fixed bottom-4 left-4 right-4 z-20 rounded-2xl border border-ash-50 bg-white/95 p-5 shadow-lg backdrop-blur-sm sm:sticky sm:bottom-0 sm:left-auto sm:right-auto sm:mt-2">
      <span className={"text-xs text-red-500"}>
        *Displayed price is an estimate. Final price will be confirmed after vendor approval.
      </span>
      {hasRestricted && (
        <div className="mt-3 rounded-xl border border-ash-100 bg-ash-50/40 p-3">
          <div className="flex items-center justify-between gap-3">
            <div className="text-xs font-semibold uppercase tracking-wide text-gray-500">
              Restricted items apply
            </div>
            <button
              className="text-xs font-semibold text-brandSecondary"
              onClick={onOpenRestricted}
            >
              Review details
            </button>
          </div>
          <div className="mt-2 text-xs text-gray-600">
            Some items are prohibited for this courier rate. Please review the restricted items
            before continuing.
          </div>
        </div>
      )}
      <div className="mt-3 flex items-center justify-between gap-4">
        <div className="flex flex-col">
          <span className="text-[11px] text-lightGray sm:hidden">Starting from</span>
          <div className="text-xl font-bold text-black mt-1">
            NPR {commaSeparator(selectedBid?.deliveryOptions?.totalCharge)}
          </div>
        </div>
        <RequestCheckoutModal destinationCountry={destinationCountry} />
      </div>
    </div>
  );
}

export default NewRequestPage;
