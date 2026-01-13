import React, { useContext, useEffect, useState } from "react";
import {
  TransitTimeIcon,
  CourierIcon,
  StarIcon,
  EmptyMessageComponent,
  MyButton,
  MyInput,
  MyModal,
  PageTemplate,
  ViewFile,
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
import { Badge, Rate, Skeleton } from "antd";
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
  const { values, setFieldValue } =
    useFormikContext<IUserPackageOrderPayload>();
  const { getBiddingHandler, isBiddingLoading, biddingLists } =
    useContext(OrderContext);
  const selectedBid = biddingLists?.find(
    (e) => e?.vendor?._id === values?.vendor,
  );
  useEffect(() => {
    if (isSearched) {
      getBiddingHandler(
        values?.sourceCountry,
        values?.destinationCountry,
        values?.itemsCustomer?.[0]?.weight,
      );
    }
  }, [
    isSearched,
    values?.sourceCountry,
    values?.destinationCountry,
    values?.itemsCustomer?.[0]?.weight,
  ]);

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
                await setFieldValue("vendor", e?.vendor?._id);
                await setFieldValue(
                  "deliveryType",
                  e?.deliveryOptions.deliveryType._id,
                );
              }}
              isSelected={
                e?.vendor?._id === values?.vendor &&
                e?.deliveryOptions?.deliveryType?._id == values?.deliveryType
              }
              details={e}
              key={key}
            />
          ))
        )}
      </div>
      {selectedBid && (
        <div className="sm:absolute fixed sm:bottom-10 bottom-5 shadow-lg p-5 border border-ash-50 rounded-xl left-5 right-5 bg-white ">
          <span className={"text-xs text-red-500"}>
            *Displayed price is an estimate. Final price will be confirmed after
            vendor approval.
          </span>
          <div className={"flex justify-between  items-center"}>
            <div>
              <div className="text-xl font-bold text-black mt-1">
                NPR {commaSeparator(selectedBid?.deliveryOptions?.totalCharge)}
              </div>
            </div>
            <RequestCheckoutModal
              destinationCountry={values?.destinationCountry}
            />
          </div>
        </div>
      )}
    </div>
  );
}

function RequestCheckoutModal({
  destinationCountry,
}: {
  destinationCountry: CountryType;
}) {
  const { values, handleSubmit, errors } =
    useFormikContext<IUserPackageOrderPayload>();
  const [openCheckout, setCheckout] = useState(false);
  const [openReceiver, setReceiver] = useState(false);
  const filledReceiverDetails =
    values?.consignee?.name &&
    values?.consignee?.phone &&
    values?.consignee?.address?.street &&
    values?.consignee?.address?.city;
  const canContinue =
    !errors?.itemsCustomer || errors?.itemsCustomer?.length == 0;
  return (
    <>
      <MyButton
        disabled={!canContinue}
        onClick={() =>
          filledReceiverDetails ? setCheckout(true) : setReceiver(true)
        }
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
            <MyButton
              name={"Confirm"}
              onClick={() => handleSubmit()}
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

function OrderDetails({
  isSearched,
  setSearch,
}: {
  isSearched?: boolean;
  setSearch?: any;
}) {
  const { getBiddingHandler } = useContext(OrderContext);
  const { values } = useFormikContext<IUserPackageOrderPayload>();

  const onSearch = async () => {
    setSearch(true);
    await getBiddingHandler(
      values?.sourceCountry,
      values?.destinationCountry,
      values?.itemsCustomer?.[0]?.weight,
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
  const min = details?.deliveryOptions?.deliveryType?.estimatedDeliveryTimeMin;
  const max = details?.deliveryOptions?.deliveryType?.estimatedDeliveryTimeMax;

  const deliveryDaysLabel = getDeliveryDaysLabel({ min: 5, max: 10 });

  if (isLoading) {
    return (
      <div>
        <Skeleton active avatar round />
      </div>
    );
  }

  return (
    <Badge.Ribbon>
      <div
        onClick={() => onClick()}
        className={`cursor-pointer border-2 rounded-xl p-3 bg-[#F5F5F5]  ${
          isSelected ? "border-brandSecondary" : "border-ash-50"
        } ${details?.vendor?.isFeatured ? "pt-2" : ""}`}
      >
        <div className="flex flex-start gap-4 p-3">
          <div className="flex items-start gap-[10px]">
            <div className="h-[48px] w-[48px] flex items-center justify-center">
              <ViewFile
                canPreview={false}
                name={[details?.vendor?.logo]}
                className="max-h-[48px] max-w-[48px] rounded-md"
              />
            </div>
          </div>

          {/* Current changing  */}
          <div className="flex flex-col gap-2">
            <div className="flex gap-2  opacity-100 rounded-sm  ">
              <div className=" rounded-md border border-[#1B1B1B] py-1 px-2 opacity-100">
                <span className=" text-sm font-semibold leading-4 ">
                  {details?.deliveryOptions?.deliveryType?.name}
                </span>
              </div>
              {details?.vendor?.isFeatured && (
                <div className=" bg-brandSecondary border rounded-md opacity-100 flex items-center gap-[10px] py-1 px-2">
                  <span className=" text-white text-sm font-semibold">
                    Featured
                  </span>
                </div>
              )}
            </div>
            <div className="flex flex-col">
              <div>
                <h2 className="font-semibold text-lg leading-5 tracking-normal">
                  {details?.vendor?.legalName || details?.vendor?.name}
                </h2>

                <p className="text-sm text-gray-500 font-semibold leading-4">
                  {getAddressHandler(details?.vendor?.address)}
                </p>
              </div>
              <div className=" flex items-baseline gap-1 whitespace-nowrap">
                <p className="text-xs text-gray-500 font-semibold leading-4">
                  Starting From
                </p>
                <p className="text-xl font-semibold leading-6">
                  NPR {commaSeparator(details?.deliveryOptions?.totalCharge)}
                </p>
              </div>
              <div className="flex gap-8">
                <div className="flex items-center gap-2 text-gray-600 font-semibold">
                  <CourierIcon />
                  <span>DHL</span>
                </div>
                {deliveryDaysLabel && (
                  <div className="flex items-center gap-2 text-green-600 font-semibold">
                    <TransitTimeIcon />
                    <span>{deliveryDaysLabel} Days</span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <StarIcon className="text-yellow-400" />
                  <span className="font-semibold">
                    {details?.currentAverageRating || 5}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Badge.Ribbon>
  );
};

export default NewRequestPage;
