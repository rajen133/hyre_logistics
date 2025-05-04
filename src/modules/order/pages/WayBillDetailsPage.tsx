import React, { useContext, useEffect } from "react";
import {
  EmptyMessageComponent,
  MyButton,
  MyInput,
  PageTemplate,
} from "components";
import { OrderContext, useAppContext } from "context";
import { AppIconType, QueryNames } from "interfaces";
import { Form, Formik } from "formik";
import {
  TimelineComponent,
  VendorAndTripDetailsComponent,
} from "../components";
import { useNavigate, useSearchParams } from "react-router-dom";
import { PageLinks } from "constant";
import { Skeleton } from "antd";

function WaybillDetailsPage() {
  const { isWaybillDetailsLoading, waybillDetails, getWaybillDetails } =
    useContext(OrderContext);
  const { isAuthenticated } = useAppContext();
  const navigate = useNavigate();
  const [query] = useSearchParams();
  const waybill = query.get(QueryNames.ID);
  const onSubmit = async (values: any) => {
    if (!values?.waybill) return;
    await getWaybillDetails(values?.waybill);
  };
  useEffect(() => {
    if (!waybill) return;
    getWaybillDetails(waybill);
  }, [waybill]);
  return (
    <PageTemplate
      transparentPage
      title={"Track your shipment"}
      backLink={
        isAuthenticated ? PageLinks.auth.login : PageLinks.dashboard.list
      }
    >
      <div className={"flex flex-col gap-5 h-full "}>
        <div className={"flex justify-center pt-1 "}>
          <Formik
            enableReinitialize
            initialValues={{ waybill: waybill }}
            onSubmit={onSubmit}
          >
            <Form
              className={
                "grid grid-cols-[auto_40px] items-center gap-2 w-[300px]"
              }
            >
              <MyInput name={"waybill"} placeholder={"Enter waybill number"} />
              <MyButton
                color={"blue"}
                htmlType={"submit"}
                iconType={AppIconType.SEARCH}
              />
            </Form>
          </Formik>
        </div>
        {isWaybillDetailsLoading ? (
          <Skeleton active />
        ) : !waybillDetails ? (
          <EmptyMessageComponent message={"No data found"} />
        ) : (
          <div className={"grid sm:grid-cols-2 grid-cols-1 gap-3"}>
            <div className={"flex flex-col items-start gap-2"}>
              <VendorAndTripDetailsComponent details={waybillDetails} />
              {!isAuthenticated && (
                <div>
                  <MyButton
                    variant={"outlined"}
                    block={true}
                    className={"rounded-full"}
                    onClick={() => navigate(PageLinks.activity.waybillDetails)}
                    iconType={AppIconType.LOGOUT}
                    name={"Login to view more details"}
                  />
                </div>
              )}
            </div>
            <div>
              <TimelineComponent details={waybillDetails} viewableOnly />
            </div>
          </div>
        )}
      </div>
    </PageTemplate>
  );
}

export default WaybillDetailsPage;
