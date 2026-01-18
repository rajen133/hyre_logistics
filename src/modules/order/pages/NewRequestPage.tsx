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
} from "interfaces";
import {
  ConsigneeForm,
  ManageConsigneeDetails,
  PickupDetailsForm,
  SourceDestinationCountryForm,
} from "../components";
import { commaSeparator, getAddressHandler } from "utils";
import { OrderContext, useAppContext } from "context";
import { Skeleton } from "antd";
import { PageLinks } from "constant";
import { useSearchParams } from "react-router-dom";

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
                await setFieldValue(
                  "deliveryType",
                  e?.deliveryOptions?.deliveryType?._id
                );
              }}
              isSelected={getBidKey(e) === selectedBidKey}
              details={e}
              key={key}
            />
          ))
        )}
      </div>
      {selectedBid && (
        <div className="sm:absolute fixed sm:bottom-10 bottom-5 shadow-lg p-5 border border-ash-50 rounded-xl left-5 right-5 bg-white ">
          <span className={"text-xs text-red-500"}>
            *Displayed price is an estimate. Final price will be confirmed after vendor approval.
          </span>
          <div className={"flex justify-between  items-center"}>
            <div>
              <div className="text-xl font-bold text-black mt-1">
                NPR {commaSeparator(selectedBid?.deliveryOptions?.totalCharge)}
              </div>
            </div>
            <RequestCheckoutModal destinationCountry={values?.destinationCountry} />
          </div>
        </div>
      )}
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
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="flex h-[44px] w-[44px] items-center justify-center rounded-xl bg-ash-50">
            <ViewFile
              canPreview={false}
              name={[details?.vendor?.logo]}
              className={"flex items-center justify-center max-h-[40px] max-w-[40px] rounded-lg"}
            />
          </div>
          <div className="flex flex-col gap-1">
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
            <span className="text-[15px] font-semibold text-primary sm:text-lg">
              {details?.vendor?.legalName || details?.vendor?.name}
            </span>
            <div className="text-[11px] text-ash-500">
              {getAddressHandler(details?.vendor?.address)}
            </div>
          </div>
        </div>
        <div className="hidden flex-col text-right sm:flex">
          <span className="text-[11px] text-lightGray">Starting from</span>
          <span className="text-lg font-semibold text-primary">
            NPR {commaSeparator(details?.deliveryOptions?.totalCharge)}
          </span>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-5 pl-[56px] text-xs font-semibold text-gray-600 sm:pl-[56px]">
          {carrierName ? (
            <div className="text-xs text-gray-500 mt-1 flex items-center gap-1">
              {carrierLogo ? (
                <ViewFile
                  canPreview={false}
                  name={[carrierLogo]}
                  className={
                    "flex items-center justify-center max-h-[32px] max-w-[32px] rounded-sm"
                  }
                />
              ) : (
                <CourierIcon />
              )}
              <span>{carrierName || "N/A"}</span>
            </div>
          ) : (
            ""
          )}
          {deliveryDaysLabel && (
            <div className="flex items-center gap-2 text-gray-500">
              <TransitTimeIcon />
              <span>{deliveryDaysLabel} Days</span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <StarIcon className="text-yellow-600" />
            <span>{details?.currentAverageRating || 5}</span>
          </div>
        </div>
        <div className="flex flex-col text-left sm:hidden">
          <span className="text-[11px] text-lightGray">Starting from</span>
          <span className="text-lg font-semibold text-primary">
            NPR {commaSeparator(details?.deliveryOptions?.totalCharge)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default NewRequestPage;
