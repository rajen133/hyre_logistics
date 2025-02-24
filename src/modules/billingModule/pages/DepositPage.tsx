import React, { useContext, useEffect, useState } from "react";

import { PageTemplate } from "templates";

import { DepositContext } from "../context";

import { EditDepositForm } from "../components";
import { AuthWrapper, MyButton, UserTableProfile } from "components";
import {
  BusinessPermissionEnum,
  DepositTypeEnum,
  IconTypeEnum,
} from "interfaces";
import { PageLinks } from "routes";
import { Outlet, useNavigate } from "react-router-dom";
import { OptionContext } from "context";
import { commaSeparator, getFullNameHandler, getIconHelper } from "utils";
import moment from "moment";
import { Form, Formik } from "formik";
import { DepositFormik } from "../helpers";

function DepositPage() {
  const {
    lists,
    isDetailsLoading,
    handlers: { getListsHandler, getDetailsHandler },
  } = useContext(DepositContext);
  const {
    handlers: { getStudentDetailsHandler },
  } = useContext(OptionContext);
  const [selectedStudent, setSelectedStudent] = useState("");

  useEffect(() => {
    getListsHandler({});
  }, []);

  useEffect(() => {
    (async () => {
      if (lists?.length > 0) {
        try {
          await Promise.all(
            lists?.map((e) => {
              return getStudentDetailsHandler({ id: e?.student_id });
            }),
          );
        } catch (err) {
          console.log("error:", err);
        }
      }
    })();
  }, [lists]);

  useEffect(() => {
    if (selectedStudent) {
      getDetailsHandler(selectedStudent);
    }
  }, [selectedStudent]);

  return (
    <PageTemplate
      transparentBg
      title={"Student Deposit"}
      breadcrumb={[
        {
          name: "Bill",
        },
      ]}
    >
      <div
        className={
          "grid grid-cols-[300px_auto] h-full overflow-scroll hideScroll gap-2"
        }
      >
        <div
          className={"bg-white h-full overflow-scroll hideScroll rounded-md"}
        >
          <DepositLists
            selectedStudent={selectedStudent}
            onSelectStudent={(id) => setSelectedStudent(id)}
          />
        </div>
        {selectedStudent && isDetailsLoading ? (
          <div className={"text-center text-[14px] text-gray-500 pt-10"}>
            Please wait loading
          </div>
        ) : selectedStudent ? (
          <div
            className={
              "bg-white px-3 rounded-md h-full overflow-scroll hideScroll"
            }
          >
            <DepositDetails studentId={selectedStudent} />
          </div>
        ) : (
          <></>
        )}
        <Outlet />
      </div>
    </PageTemplate>
  );
}

const DepositDetails = ({ studentId }: { studentId: string }) => {
  const { details } = useContext(DepositContext);
  const {
    optionObjects: { studentOptionsObject },
  } = useContext(OptionContext);
  const DownIcon = getIconHelper(IconTypeEnum.DOWN);
  const UpIcon = getIconHelper(IconTypeEnum.UP);

  return (
    <div className={"flex flex-col h-full overflow-scroll hideScroll"}>
      <div className={"py-[7px] border-b"}>
        <div className={"font-displaySemiBold"}>
          {getFullNameHandler(studentOptionsObject?.[studentId])} | Deposit
          Details
        </div>
      </div>
      <div
        className={
          "grid grid-cols-[450px_auto] text-[14px] h-full overflow-scroll hideScroll gap-5 "
        }
      >
        <div
          className={
            "flex flex-col border-r border rounded-md my-4 h-[95%] overflow-scroll hideScroll"
          }
        >
          <div
            className={
              "flex items-center justify-between border-b p-2 bg-gray-100"
            }
          >
            <span className={"font-displaySemiBold"}>Statements</span>
            <span className={"font-displaySemiBold"}>
              Rs. {commaSeparator(details?.amount)}
            </span>
          </div>
          <div className={"flex flex-col h-full overflow-scroll"}>
            {details?.audit?.length < 1 ? (
              <div className={"text-gray-500 text-[12px] text-center py-5"}>
                No statements
              </div>
            ) : (
              details?.audit?.map((e, key) => {
                return (
                  <div
                    key={key}
                    className={"flex items-start justify-between p-2 border-b"}
                  >
                    <div className={"flex flex-col"}>
                      <div className={"text-[14px] "}>
                        Fund{" "}
                        {e?.type == DepositTypeEnum.DEPOSIT
                          ? "Deposited by"
                          : "Withdrawn by"}{" "}
                        {e?.deposited_by}
                      </div>
                      <div className={"flex gap-1 items-center  text-[10px]"}>
                        <span className={""}>
                          {moment(e?.deposited_on).format("YYYY-MM-DD hh:mm A")}
                        </span>{" "}
                        |{" "}
                        <span className={""}>
                          Depository contact: {e?.contact_no}
                        </span>
                      </div>

                      <span className={"text-[10px] italic text-gray-400"}>
                        Recorded by: {e?.name}({e?.user_type})
                      </span>
                    </div>
                    <div
                      className={`flex items-center gap whitespace-nowrap min-w-[70px] `}
                    >
                      {e?.type == DepositTypeEnum.DEPOSIT ? (
                        <UpIcon className={"text-green-500"} />
                      ) : (
                        <DownIcon className={"text-red-500"} />
                      )}{" "}
                      Rs. {commaSeparator(e?.amount)}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
        <div className={"border-l px-5 "}>
          <EditDepositDetails studentId={studentId} />
        </div>
      </div>
    </div>
  );
};

const EditDepositDetails = ({ studentId }: { studentId: string }) => {
  const {
    handlers: { editDetailsHandler, getDetailsHandler },
  } = useContext(DepositContext);
  const submitHandler = (values: any, actions: any) => {
    editDetailsHandler(values, null, {
      onSuccess(payload?: any): any {
        getDetailsHandler(studentId);
        actions?.resetForm(
          DepositFormik.initialValues({
            student_id: studentId,
          }),
        );
      },
    });
  };
  return (
    <div>
      <Formik
        enableReinitialize
        initialValues={DepositFormik.initialValues({
          student_id: studentId,
        })}
        validationSchema={DepositFormik.validationSchema}
        onSubmit={submitHandler}
      >
        <Form className={"flex flex-col gap-2 my-4"}>
          <div className={"font-displaySemiBold text-[15px]"}>
            Record Transactions
          </div>
          <EditDepositForm hideStudent />
        </Form>
      </Formik>
    </div>
  );
};
const DepositLists = ({
  onSelectStudent,
  selectedStudent,
}: {
  onSelectStudent(id: string): any;
  selectedStudent: string;
}) => {
  const { lists, isLoading } = useContext(DepositContext);
  const navigate = useNavigate();
  const {
    optionObjects: { studentOptionsObject },
  } = useContext(OptionContext);
  return (
    <div className={"flex flex-col gap-1 h-full overflow-scroll hideScroll"}>
      <div
        className={
          "flex items-center justify-between gap-2 border-b py-[5px] px-2"
        }
      >
        <div className={"font-displaySemiBold"}>Student Deposits</div>
        <div className={"flex justify-end"}>
          <AuthWrapper
            hideChild
            business_permission={BusinessPermissionEnum.DEPOSIT_CREATE}
          >
            <MyButton
              size={"sm"}
              colorType={"dark_blue"}
              name={"Add"}
              iconType={IconTypeEnum.ADD}
              onClick={() => navigate(PageLinks.deposit.create)}
            />
          </AuthWrapper>
        </div>
      </div>
      {isLoading ? (
        <span className={"text-[12px] text-center text-gray-500"}>
          Loading...
        </span>
      ) : lists?.length < 1 ? (
        <span className={"text-[12px] text-center text-gray-500"}>
          No Depositors
        </span>
      ) : (
        <div className={"h-full overflow-y-scroll pl-2"}>
          {lists?.map((e, key) => {
            const isSelected = e?.student_id == selectedStudent;
            return (
              <div
                className={`flex items-center justify-between cursor-pointer gap-2 p-2 border-b-[1px] min-h-[50px] ${
                  isSelected ? "bg-gray-100" : "hover:bg-gray-50"
                }`}
                key={key}
                onClick={() => onSelectStudent(e?.student_id)}
              >
                <UserTableProfile
                  details={{
                    firstName:
                      studentOptionsObject?.[e?.student_id]?.first_name,
                    middleName:
                      studentOptionsObject?.[e?.student_id]?.middle_name,
                    lastName: studentOptionsObject?.[e?.student_id]?.last_name,
                  }}
                  user_id={e?.student_id}
                />
                <div
                  className={`min-w-[70px] font-displaySemiBold text-[12px]  ${
                    e?.amount > 0 ? "text-gray-900" : "text-red-500"
                  }`}
                >
                  Rs. {commaSeparator(e?.amount)}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
export default DepositPage;
