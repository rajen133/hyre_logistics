import React, { useContext, useEffect, useState } from "react";
import {
  EmptyMessageComponent,
  MyButton,
  MyInput,
  MyModal,
  PageTemplate,
  ViewFile,
} from "components";
import { Form, Formik, useFormikContext } from "formik";
import { OrderFormik } from "../helpers";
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
import { InfoCircleOutlined } from "@ant-design/icons";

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

  if (isLoading) {
    return (
      <div>
        <Skeleton active avatar round />
      </div>
    );
  }

  return (
    <Badge.Ribbon
      placement="start"
      style={{ display: details?.vendor?.isFeatured ? "block" : "none" }}
      text="★ Featured"
      color="#FFD700"
    >
      <div
        onClick={() => onClick()}
        className={`flex sm:flex-row gap-2 flex-col sm:items-end items-start cursor-pointer  justify-between p-4 border-2 ${
          details?.vendor?.isFeatured ? "pt-8" : ""
        } ${isSelected ? "  border-black" : "border-ash-50"} rounded-lg`}
      >
        <div className={"flex flex-col items-start"}>
          <div className={"flex items-start gap-2"}>
            <div
              className={"flex items-center justify-center h-[50px] w-[50px]"}
            >
              <ViewFile
                canPreview={false}
                name={[details?.vendor?.logo]}
                className={
                  "flex items-center justify-center max-h-[40px] max-w-[40px] rounded-md"
                }
              />
            </div>
            <div className={"flex flex-col"}>
              <div className="flex items-center gap-4">
                <span
                  className={
                    " font-semibold leading-[22px] tracking-normal text-[14px] text-[#EE1E1E] "
                  }
                >
                  {details?.deliveryOptions?.deliveryType?.name}
                </span>

                {(min != null || max != null) && (
                  <div className="flex items-center gap-1">
                    <span
                      className={
                        " font-semibold leading-[22px] tracking-normal text-sm text-[#EE1E1E] "
                      }
                    >
                      <svg width="5" height="5" viewBox="0 0 8 8">
                        <circle cx="4" cy="4" r="4" fill="#2BA218" />
                      </svg>
                    </span>
                    <span className=" font-semibold text-[14px] leading-[22px] tracking-[0px] align-middle text-[#2BA218] mr-1">
                      {[
                        details?.deliveryOptions?.deliveryType
                          ?.estimatedDeliveryTimeMin,
                        details?.deliveryOptions?.deliveryType
                          ?.estimatedDeliveryTimeMax,
                      ]
                        .filter((v) => v !== null && v !== undefined)
                        .join("-") || "N/A"}{" "}
                      days
                    </span>
                    <span>
                      <InfoCircleOutlined className="w-[22px] h-[22px]  opacity-100 " />
                    </span>
                  </div>
                )}
              </div>

              <span
                className={
                  " font-bold text-xl leading-[22px] tracking-normal align-middle"
                }
              >
                {details?.vendor?.legalName || details?.vendor?.name}
              </span>
              <Rate
                className={"text-[14px] py-2"}
                allowHalf
                value={details?.currentAverageRating || 5}
              />
              <div className=" font-semibold text-xs text-gray-600  tracking-normal align-middle">
                {getAddressHandler(details?.vendor?.address)}
              </div>
            </div>
          </div>
        </div>
        <div className={"flex flex-col  whitespace-nowrap"}>
          <span className={"text-gray-600 text-xs font-semibold"}>
            Starting from
          </span>
          <span className={"font-bold text-xl "}>
            NPR. {commaSeparator(details?.deliveryOptions?.totalCharge)}
          </span>
        </div>
      </div>
    </Badge.Ribbon>
  );
};

export default NewRequestPage;
