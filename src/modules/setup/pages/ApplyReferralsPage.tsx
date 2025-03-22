import React, { useContext } from "react";
import { MyButton, MyInput, PageTemplate } from "components";
import { Form, Formik } from "formik";
import * as yup from "yup";
import { useAppContext, UtilityContext } from "context";
import { useNavigate } from "react-router-dom";
import { PageLinks } from "constant";
function ApplyReferralsPage() {
  const { applyReferralHandler } = useContext(UtilityContext);
  const { userDetails } = useAppContext();
  const navigate = useNavigate();
  const onSubmit = async (values: any) => {
    await applyReferralHandler(values?.code, {
      onSuccess: async () => {
        navigate(PageLinks.dashboard.list);
      },
    });
  };
  return (
    <PageTemplate title={"Apply Referral"}>
      <div className={"flex items-center justify-center h-full"}>
        <Formik
          initialValues={{
            code: "",
          }}
          validationSchema={yup.object().shape({
            code: yup.string().required(" "),
          })}
          onSubmit={onSubmit}
        >
          <Form
            className={"flex flex-col gap-3 p-5 w-[500px] border rounded-md"}
          >
            <div className={"text-center"}>
              <span>
                Your code:{" "}
                <span className={"text-blue-500"}>
                  {userDetails?.referralCode}
                </span>
              </span>
            </div>
            <MyInput
              label={"Code"}
              name={"code"}
              placeholder={"Enter referral code"}
              isRequired
            />
            <div className={"flex flex-col gap-1"}>
              <MyButton htmlType={"submit"} name={"Apply"} />
              <MyButton
                variant={"text"}
                name={"Skip"}
                onClick={() => {
                  navigate(PageLinks.dashboard.list);
                }}
              />
            </div>
          </Form>
        </Formik>
      </div>
    </PageTemplate>
  );
}

export default ApplyReferralsPage;
