import React, { useContext } from "react";

import {
  BusinessPermissionEnum,
  ProductRequestInterface,
  PurchaseOrderStatusEnum,
  RoleTypeEnum,
  TableColumnInterface,
} from "interfaces";
import { useAuthorizationHook } from "hooks";
import {
  MyCheckInput,
  MyMoreOptionButton,
  StatusButton,
  UserTableProfile,
} from "components";

import { useNavigate } from "react-router-dom";
import { PageLinks } from "routes";

import { ProductRequestContext } from "../context";
import { OptionContext } from "context";
import { Form, Formik } from "formik";
import { getInventoryStatusColor } from "../helpers";
import moment from "moment/moment";

function ProductRequestTableColumn({
  listType,
  query,
}: {
  listType?: PurchaseOrderStatusEnum;
  query: any;
  isSalesReport?: boolean;
}): TableColumnInterface<ProductRequestInterface>[] {
  const {
    handlers: { deleteHandler, getListsHandler },
    changeStatusHandler,
  } = useContext(ProductRequestContext);
  const {
    optionObjects: { usersOptionsObject },
  } = useContext(OptionContext);
  const { checkHaveAccess, checkRoleType, currentUserId } =
    useAuthorizationHook();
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
      title: "Requested By",
      render(renderData) {
        const userDetails = usersOptionsObject?.[renderData?.user_id];
        return (
          <UserTableProfile
            user_id={renderData?.user_id}
            details={{
              firstName: userDetails?.name,
              role: userDetails?.type,
            }}
          />
        );
      },
    },
    {
      title: "Product",
      render(renderData) {
        return <span>{renderData?.product_request?.length}</span>;
      },
    },
    listType === PurchaseOrderStatusEnum.APPROVED && {
      title: "Billable",
      render(renderData) {
        return (
          <div className={"flex flex-col"}>
            <span>{renderData?.is_billable ? "Billable" : "Non-billable"}</span>
            {renderData?.is_billable && renderData?.instant_billing && (
              <span className={"text-[12px] text-red-500"}>
                Instant Billing
              </span>
            )}
          </div>
        );
      },
    },
    listType !== PurchaseOrderStatusEnum.PENDING && {
      title:
        listType === PurchaseOrderStatusEnum.DECLINED
          ? "Declined at"
          : "Approved at",
      render(renderData) {
        return (
          <span>{moment(renderData?.approved_at).format("YYYY-MM-DD")}</span>
        );
      },
    },
    listType !== PurchaseOrderStatusEnum.PENDING && {
      title:
        listType === PurchaseOrderStatusEnum.DECLINED
          ? "Declined by"
          : "Approved By",
      render(renderData) {
        const details = usersOptionsObject?.[renderData?.approved_by];
        return (
          <UserTableProfile
            details={{
              firstName: details?.name,
              role: details?.type,
            }}
          />
        );
      },
    },

    {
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
                onSubmit={(values: any) => {
                  if (renderData?.status == PurchaseOrderStatusEnum.PENDING) {
                    changeStatusHandler(
                      renderData?.id,
                      {
                        is_billable: values?.is_billable ? "true" : "false",
                        instant_billing: values?.instant_billing
                          ? "true"
                          : "false",
                      },
                      PurchaseOrderStatusEnum.APPROVED,
                      {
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
                      },
                    );
                  }
                }}
              >
                {({ values }) => {
                  const isStudent =
                    usersOptionsObject?.[renderData?.user_id]?.type ===
                    RoleTypeEnum.STUDENT;
                  return (
                    <Form className={"flex flex-col gap-2 w-full"}>
                      {isStudent && (
                        <MyCheckInput
                          valueTypeBoolean
                          inputSize={"sm"}
                          name={"is_billable"}
                          label={"Billable"}
                        />
                      )}
                      {isStudent && values?.is_billable && (
                        <MyCheckInput
                          inputSize={"sm"}
                          valueTypeBoolean
                          name={"instant_billing"}
                          label={"Instant Billing"}
                        />
                      )}
                      <button
                        type={"submit"}
                        style={{
                          backgroundColor: getInventoryStatusColor(
                            PurchaseOrderStatusEnum.APPROVED,
                          ),
                        }}
                        className={`flex items-center justify-center gap-2  p-1 py-1 text-[10px] cursor-pointer text-white rounded-full text-center`}
                      >
                        Approved
                      </button>
                    </Form>
                  );
                }}
              </Formik>
            }
            isDisabled={!canApprove}
            status={[
              {
                color: getInventoryStatusColor(PurchaseOrderStatusEnum.PENDING),
                label: "Pending",
                value: PurchaseOrderStatusEnum.PENDING,
                hide: true,
              },
              {
                color: getInventoryStatusColor(
                  PurchaseOrderStatusEnum.APPROVED,
                ),
                label: "Approved",
                hide: true,
                value: PurchaseOrderStatusEnum.APPROVED,
              },
              {
                color: getInventoryStatusColor(
                  PurchaseOrderStatusEnum.DECLINED,
                ),
                label: "Declined",
                hide: renderData?.status !== PurchaseOrderStatusEnum.PENDING,
                value: PurchaseOrderStatusEnum.DECLINED,
              },
            ]}
            active={renderData?.status}
            onChangeHandler={(active: PurchaseOrderStatusEnum) => {
              changeStatusHandler(renderData?.id, {}, active, {
                onSuccess() {
                  getListsHandler(query);
                },
              });
            }}
          />
        );
      },
    },

    listType === PurchaseOrderStatusEnum.PENDING && {
      title: "Action",
      render(renderData) {
        const isOwner = renderData?.user_id === currentUserId;
        return (
          <MyMoreOptionButton
            options={[
              (canEdit || isOwner) && {
                name: "Edit",
                handler() {
                  navigate(
                    PageLinks.inventoryProductRequest.edit(renderData?.id),
                  );
                },
              },
              (canDelete || isOwner) && {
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
