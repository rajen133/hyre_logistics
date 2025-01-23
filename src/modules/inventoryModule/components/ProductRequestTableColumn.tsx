import React, { useContext } from "react";

import {
  BusinessPermissionEnum,
  ProductRequestInterface,
  PurchaseOrderStatusEnum,
  RoleTypeEnum,
  StatusColorEnum,
  TableColumnInterface,
} from "interfaces";
import { useAuthorizationHook } from "hooks";
import {
  MyButton,
  MyCheckInput,
  MyMoreOptionButton,
  StatusButton,
} from "components";

import { useNavigate } from "react-router-dom";
import { PageLinks } from "routes";

import { ProductRequestContext } from "../context";
import { OptionContext } from "context";
import { Form, Formik } from "formik";
import { commaSeparator } from "utils";

function ProductRequestTableColumn(
  query?: any,
  isSalesReport?: boolean,
): TableColumnInterface<ProductRequestInterface>[] {
  const {
    handlers: { deleteHandler, getListsHandler },
    approveProductRequestHandler,
  } = useContext(ProductRequestContext);
  const {
    optionObjects: { usersOptionsObject, inventoryProductOptionsObject },
  } = useContext(OptionContext);
  const { checkHaveAccess, checkRoleType } = useAuthorizationHook();
  const isStudent = checkRoleType(RoleTypeEnum.STUDENT);
  const navigate = useNavigate();
  const canDelete =
    checkHaveAccess(BusinessPermissionEnum.PRODUCT_REQUEST_DELETE) || isStudent;
  const canEdit =
    checkHaveAccess(BusinessPermissionEnum.PRODUCT_REQUEST_UPDATE) || isStudent;
  const canApprove = checkHaveAccess(
    BusinessPermissionEnum.PRODUCT_REQUEST_APPROVE,
  );

  return [
    {
      title: "S.N",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    !isStudent && {
      title: "User",
      render(renderData) {
        return (
          <span>{usersOptionsObject[renderData?.user_id]?.name || "-"}</span>
        );
      },
    },
    {
      title: "Product",
      render(renderData) {
        return (
          <span>
            {inventoryProductOptionsObject[renderData?.product_id]?.name || "-"}
          </span>
        );
      },
    },
    !isStudent && {
      title: "Billable",
      render(renderData) {
        return (
          <span>{renderData?.is_billable ? "Billable" : "Non-billable"}</span>
        );
      },
    },
    !isStudent && {
      title: "Instant Billing",
      render(renderData) {
        return <span>{renderData?.instant_billing ? "Yes" : "No"}</span>;
      },
    },
    {
      title: "Qty.",
      render(renderData) {
        return <span>{renderData?.qty}</span>;
      },
    },
    {
      title: "Per unit price",
      render(renderData) {
        return <span>Rs. {commaSeparator(renderData?.price_per_unit)}</span>;
      },
    },
    {
      title: "Total Amount",
      render(renderData) {
        return <span>Rs. {commaSeparator(renderData?.total_amount)}</span>;
      },
    },
    !isSalesReport && {
      title: "Status",
      render(renderData) {
        return (
          <StatusButton
            topChildren={
              <Formik
                initialValues={{
                  is_billable: renderData?.is_billable || false,
                  instant_billing: renderData?.instant_billing || false,
                }}
                onSubmit={(values) => {
                  if (renderData?.status == PurchaseOrderStatusEnum.PENDING) {
                    approveProductRequestHandler(renderData?.id, values, {
                      onSuccess(payload?: any): any {
                        if (values?.is_billable) {
                          if (values?.instant_billing) {
                            navigate(
                              PageLinks.inventoryProductRequest.billing(
                                payload?.id,
                              ),
                            );
                          } else {
                            navigate(
                              PageLinks.inventoryProductRequest.studentFee(
                                payload?.id,
                              ),
                            );
                          }
                        } else {
                          getListsHandler(query);
                        }
                      },
                    });
                  }
                }}
              >
                <Form className={"flex flex-col gap-1 w-full"}>
                  <MyCheckInput
                    valueTypeBoolean
                    inputSize={"sm"}
                    name={"is_billable"}
                    label={"Billable"}
                  />
                  <MyCheckInput
                    inputSize={"sm"}
                    valueTypeBoolean
                    name={"instant_billing"}
                    label={"Instant Billing"}
                  />
                  <MyButton
                    size={"sm"}
                    name={"Approve"}
                    type={"submit"}
                    colorType={"blue"}
                  />
                </Form>
              </Formik>
            }
            isDisabled={
              !(
                canApprove &&
                renderData?.status == PurchaseOrderStatusEnum.PENDING
              )
            }
            status={[
              {
                color: StatusColorEnum.YELLOW,
                label: "Pending",
                value: PurchaseOrderStatusEnum.PENDING,
                hide: true,
              },
              {
                color: StatusColorEnum.GREEN,
                label: "Approved",
                hide: true,
                value: PurchaseOrderStatusEnum.APPROVED,
              },
            ]}
            active={renderData?.status}
            onChangeHandler={() => {}}
          />
        );
      },
    },

    !isSalesReport && {
      title: "Action",
      render(renderData) {
        return (
          <MyMoreOptionButton
            options={[
              canEdit &&
                renderData?.status === PurchaseOrderStatusEnum.PENDING && {
                  name: "Edit",
                  handler() {
                    navigate(
                      PageLinks.inventoryProductRequest.edit(renderData?.id),
                    );
                  },
                },
              canDelete &&
                renderData?.status === PurchaseOrderStatusEnum.PENDING && {
                  name: "Delete",
                  handler() {
                    deleteHandler(renderData?.id, {
                      onSuccess(): any {
                        getListsHandler(query);
                      },
                    });
                  },
                },
            ]}
          />
        );
      },
    },
  ];
}

export default ProductRequestTableColumn;
