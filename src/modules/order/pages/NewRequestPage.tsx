import React, { useContext, useEffect, useState } from "react";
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
import { useAuthorization, useQueryParams, useScreenSize } from "hooks";
import {
  AppIconType,
  CountryType,
  IBidding,
  IUserPackageOrderPayload,
  QueryNames,
  UserType,
  IRestrictedItem,
} from "interfaces";
import {
  ConsigneeForm,
  ManageConsigneeDetails,
  PickupDetailsForm,
  SourceDestinationCountryForm,
} from "../components";
import { commaSeparator, getAddressHandler, getIconsHandler } from "utils";
import { OrderContext, useAppContext } from "context";
import { Drawer, List, Skeleton } from "antd";
import { ApiUrl, PageLinks } from "constant";
import { useSearchParams } from "react-router-dom";
import { Api } from "services";
import VirtualList from "rc-virtual-list";

function NewRequestPage() {
  const { requestOrderHandler } = useContext(OrderContext);
  const { goToActivityDetails } = useQueryParams();
  const { userDetails } = useAppContext();
  const { currentRole } = useAuthorization();
  const isUser = currentRole === UserType.USER;
  const { isSmScreen } = useScreenSize();
  const [isSearched, setSearched] = useState(false);
  const [query] = useSearchParams();
  const srcCountry: any = query.get(QueryNames.SOURCE);
  const destCountry: any = query.get(QueryNames.DESTINATION);

  const onSubmit = async (values: any) => {
    await requestOrderHandler(values, {
      onSuccess: async (res) => {
        goToActivityDetails(isUser ? res?.activity : res?._id);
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
        <Form
          className={
            "grid sm:grid-cols-[400px_auto] grid-cols-1 sm:h-full overflow-y-scroll hide-scrollbar sm:gap-10 gap-5"
          }
        >
          <div className={""}>
            <OrderDetails isSearched={isSearched} setSearch={setSearched} />
          </div>
          {isSearched && <BiddingList isSearched={isSearched} />}
        </Form>
      </Formik>
    </PageTemplate>
  );
}

function BiddingList({ isSearched }: { isSearched?: boolean }) {
  const { values, setFieldValue } = useFormikContext<IUserPackageOrderPayload>();
  const { getBiddingHandler, isBiddingLoading, biddingLists } = useContext(OrderContext);
  const [selectedBidKey, setSelectedBidKey] = useState<string | null>(null);
  const [restrictedGroups, setRestrictedGroups] = useState<
    {
      groupId?: string;
      groupName: string;
      groupDescription?: string;
      items: IRestrictedItem[];
    }[]
  >([]);
  const [restrictedDrawerOpen, setRestrictedDrawerOpen] = useState(false);
  const { getApi } = Api();
  const InfoIcon = getIconsHandler(AppIconType.INFO);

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
  const selectedBid = biddingLists?.find((e) => getBidKey(e) === selectedBidKey);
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

  useEffect(() => {
    if (isSearched) {
      getBiddingHandler(
        values?.sourceCountry,
        values?.destinationCountry,
        values?.itemsCustomer?.[0]?.weight
      );
    }
  }, [
    isSearched,
    values?.sourceCountry,
    values?.destinationCountry,
    values?.itemsCustomer?.[0]?.weight,
  ]);
  useEffect(() => {
    if (!selectedBidKey && values?.vendor && values?.deliveryType) {
      const fallbackBid = biddingLists?.find(
        (bid) =>
          bid?.vendor?._id === values?.vendor &&
          bid?.deliveryOptions?.deliveryType?._id === values?.deliveryType
      );
      if (fallbackBid) {
        setSelectedBidKey(getBidKey(fallbackBid));
      }
    }
  }, [biddingLists, selectedBidKey, values?.vendor, values?.deliveryType]);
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

  return (
    <div className="flex flex-col gap-2 relative h-full overflow-y-scroll hide-scrollbar">
      <span className={"font-bold text-2xl"}>Choose Courier Company</span>
      <div className={"flex flex-col gap-2 h-full overflow-y-scroll pb-40"}>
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
                setSelectedBidKey(getBidKey(e));
                await setFieldValue("vendor", e?.vendor?._id);
                await setFieldValue("deliveryType", e?.deliveryOptions?.deliveryType?._id);
              }}
              isSelected={getBidKey(e) === selectedBidKey}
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
      <Drawer
        open={restrictedDrawerOpen}
        width={600}
        title={"Restricted Items"}
        onClose={() => setRestrictedDrawerOpen(false)}
      >
        <div className="flex flex-col gap-4">
          {restrictedGroups?.length ? (
            <div className="flex flex-col gap-4 max-h-[70vh] overflow-y-auto">
              {restrictedGroups.map((group) => (
                <div
                  key={group?.groupId || group?.groupName}
                  className="rounded-xl border border-ash-100 bg-white p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-gray-800">{group?.groupName}</div>
                      <div className="text-xs text-gray-500">
                        {group?.groupDescription || "No description"}
                      </div>
                    </div>
                    <span className="rounded-full bg-ash-50 px-2 py-1 text-[11px] font-semibold text-gray-600">
                      {group?.items?.length || 0} items
                    </span>
                  </div>
                  {group?.items?.length ? (
                    <List className="mt-3">
                      {
                        (group?.items?.length > 20 ? (
                          <VirtualList
                            data={group?.items || []}
                            height={320}
                            itemHeight={68}
                            itemKey={(item: IRestrictedItem) => item?._id}
                          >
                            {(item) => (
                              <List.Item key={item?._id}>
                                <div className="flex items-start gap-3">
                                  {item?.imageFileName ? (
                                    <div className="h-10 w-10 flex-shrink-0 overflow-hidden rounded-xl">
                                      <ViewFile
                                        canPreview={false}
                                        name={[item?.imageFileName]}
                                        className={"h-full w-full object-cover"}
                                      />
                                    </div>
                                  ) : (
                                    <div className="h-10 w-10 rounded-xl bg-brandSecondary/10 text-brandSecondary flex items-center justify-center flex-shrink-0">
                                      <InfoIcon className="text-sm" />
                                    </div>
                                  )}
                                  <div className="flex flex-col">
                                    <div className="text-sm font-semibold text-gray-800">
                                      {item?.name}
                                    </div>
                                    <div
                                      className="text-xs text-gray-500"
                                      style={{
                                        display: "-webkit-box",
                                        WebkitLineClamp: 2,
                                        WebkitBoxOrient: "vertical",
                                        overflow: "hidden",
                                      }}
                                    >
                                      {item?.description || "No description"}
                                    </div>
                                  </div>
                                </div>
                              </List.Item>
                            )}
                          </VirtualList>
                        ) : (
                          group?.items?.map((item) => (
                            <List.Item key={item?._id}>
                              <div className="flex items-start gap-3">
                                {item?.imageFileName ? (
                                  <div className="h-10 w-10 flex-shrink-0 overflow-hidden rounded-xl">
                                    <ViewFile
                                      canPreview={false}
                                      name={[item?.imageFileName]}
                                      className={"h-full w-full object-cover"}
                                    />
                                  </div>
                                ) : (
                                  <div className="h-10 w-10 rounded-xl bg-brandSecondary/10 text-brandSecondary flex items-center justify-center flex-shrink-0">
                                    <InfoIcon className="text-sm" />
                                  </div>
                                )}
                                <div className="flex flex-col">
                                  <div className="text-sm font-semibold text-gray-800">
                                    {item?.name}
                                  </div>
                                  <div
                                    className="text-xs text-gray-500"
                                    style={{
                                      display: "-webkit-box",
                                      WebkitLineClamp: 2,
                                      WebkitBoxOrient: "vertical",
                                      overflow: "hidden",
                                    }}
                                  >
                                    {item?.description || "No description"}
                                  </div>
                                </div>
                              </div>
                            </List.Item>
                          ))
                        )) as React.ReactNode
                      }
                    </List>
                  ) : (
                    <div className="mt-3 text-xs text-gray-400">No restricted items.</div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <EmptyMessageComponent message={"No restricted items"} />
          )}
        </div>
      </Drawer>
    </div>
  );
}

function RequestCheckoutModal({ destinationCountry }: { destinationCountry: CountryType }) {
  const { values, handleSubmit, errors } = useFormikContext<IUserPackageOrderPayload>();
  const [openCheckout, setCheckout] = useState(false);
  const [openReceiver, setReceiver] = useState(false);
  const filledReceiverDetails =
    values?.consignee?.name &&
    values?.consignee?.phone &&
    values?.consignee?.address?.street &&
    values?.consignee?.address?.city;
  const canContinue = !errors?.itemsCustomer || errors?.itemsCustomer?.length == 0;
  return (
    <>
      <MyButton
        disabled={!canContinue}
        onClick={() => (filledReceiverDetails ? setCheckout(true) : setReceiver(true))}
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
                label={"Phone number"}
                placeholder={"Phone number"}
              />{" "}
              <MyInput
                isRequired
                name={"shipper.address"}
                label={"Address"}
                placeholder={"Address"}
              />
              <PickupDetailsForm hidePackageDetails />
            </div>
            <MyButton name={"Confirm"} onClick={() => handleSubmit()} htmlType={"submit"} />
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
                setReceiver(false);
                setCheckout(true);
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

  const onSearch = async () => {
    setSearch(true);
    await getBiddingHandler(
      values?.sourceCountry,
      values?.destinationCountry,
      values?.itemsCustomer?.[0]?.weight
    );
  };
  const canSearch =
    values?.itemsCustomer?.length > 0 &&
    values?.itemsCustomer?.[0]?.description &&
    values?.itemsCustomer?.[0]?.weight;
  return (
    <div className={"flex flex-col gap-4"}>
      {/*  selection of country and weight*/}
      <span className={"font-bold text-xl"}>Get a delivery</span>
      <div className={"flex flex-col gap-2"}>
        <SourceDestinationCountryForm onlyCountry />
        <MyInput
          label={"What to deliver"}
          name="itemsCustomer.0.description"
          inputType="text-area"
          placeholder="Contents of Parcel: Clothing, dried meat, and other miscellaneous items."
          isRequired
        />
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

const VendorCard = ({
  details,
  isSelected,
  onClick,
  isLoading,
  restrictedGroups,
}: {
  details?: Partial<IBidding>;
  isSelected?: boolean;
  onClick?: any;
  isLoading?: boolean;
  restrictedGroups?: {
    groupId?: string;
    groupName: string;
    groupDescription?: string;
    items: IRestrictedItem[];
  }[];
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
    return (
      <div>
        <Skeleton active avatar round />
      </div>
    );
  }

  return (
    <div
      onClick={() => onClick()}
      className={`flex cursor-pointer flex-col gap-3 rounded-2xl border bg-bgPrimary p-4 shadow-[0_10px_28px_rgba(0,0,0,0.08)] transition ${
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
          <div className="text-xs text-gray-500 mt-1 flex items-center gap-2 min-w-0">
            {carrierLogo ? (
              <ViewFile
                canPreview={false}
                name={[carrierLogo]}
                className={"flex items-center justify-center max-h-[24px] max-w-[24px] rounded-sm"}
              />
            ) : (
              <CourierIcon />
            )}
            <span className="break-words min-w-0">{carrierName || "Carrier N/A"}</span>
          </div>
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
      {isSelected && restrictedGroups?.length ? (
        <div className="border-t border-ash-100 pt-3">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">
            Restricted Items
          </div>
          <div className="pt-2 text-xs text-gray-500">
            See restricted items in the details card below.
          </div>
        </div>
      ) : null}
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
    <div className="sm:absolute fixed sm:bottom-10 bottom-5 shadow-lg p-5 border border-ash-50 rounded-2xl left-5 right-5 bg-white">
      <span className={"text-xs text-red-500"}>
        *Displayed price is an estimate. Final price will be confirmed after vendor approval.
      </span>
      {hasRestricted && (
        <div className="mt-3 rounded-xl border border-ash-100 bg-ash-50/40 p-3">
          <div className="flex items-center justify-between gap-3">
            <div className="text-xs font-semibold uppercase tracking-wide text-gray-500">
              Restricted Items
            </div>
            <button
              className="text-xs font-semibold text-brandSecondary"
              onClick={onOpenRestricted}
            >
              View all
            </button>
          </div>
          <div className="mt-2 flex flex-col gap-2 text-xs text-gray-600">
            {restrictedGroups.map((group) => (
              <div
                key={group?.groupId || group?.groupName}
                className="flex items-center justify-between gap-2 rounded-xl bg-white px-3 py-2"
              >
                <div className="flex flex-col">
                  <span className="font-semibold text-gray-700">{group?.groupName}</span>
                  <span className="text-[11px] text-gray-500">
                    {group?.items?.length || 0} items
                  </span>
                </div>
                <span className="text-[11px] text-gray-400">Details</span>
              </div>
            ))}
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
