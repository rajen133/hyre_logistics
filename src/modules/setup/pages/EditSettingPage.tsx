import React, { useContext } from "react";
import {
  MyFormSubmitButton,
  MyInput,
  PageHelmet,
  PageTemplate,
} from "components";
import { useQueryParams } from "hooks";
import { Form, Formik } from "formik";
import { SettingForm } from "../helpers";
import { useAppContext, UtilityContext } from "context";

function EditSettingPage() {
  const { getResponsiveBackLink } = useQueryParams();
  const {
    setting,
    handler: { getSettingsHandler },
  } = useAppContext();
  const { editSystemSettingHandler } = useContext(UtilityContext);

  const onSubmit = async (values: any) => {
    await editSystemSettingHandler(values, {
      onSuccess: async () => {
        await getSettingsHandler();
      },
    });
  };
  const Title = ({ label }) => {
    return <span className={"text-lg font-semibold"}>{label}</span>;
  };
  const Content = ({ title, description, content }) => {
    return (
      <div className={"flex items-center justify-between "}>
        <div className={"flex flex-col"}>
          <span className={"text-sm"}>{title}</span>
          <span className={"text-xs text-ash-500"}>{description}</span>
        </div>
        <div>{content}</div>
      </div>
    );
  };
  return (
    <>
      <PageHelmet title="Setup | System Settings" />
      <PageTemplate backLink={getResponsiveBackLink()} title={"System Setting"}>
        <Formik
          enableReinitialize
          initialValues={SettingForm.initialValue(setting)}
          validationSchema={SettingForm.validationSchema}
          onSubmit={onSubmit}
        >
          <Form className={"flex flex-col gap-5 pb-5"}>
            <Content
              title={"System Status"}
              description={
                "Enable or disable the entire referral system globally."
              }
              content={
                <MyInput
                  inputSize={"middle"}
                  name={"systemOn"}
                  inputType={"switch"}
                />
              }
            />
            {/*Referral*/}
            <div className={"flex flex-col gap-2"}>
              <Title label={"Referral Configurations"} />
              <div className={"flex flex-col gap-2"}>
                <Content
                  title={"Referral Feature Activated"}
                  content={
                    <MyInput
                      inputSize={"middle"}
                      name={"referral.isActivated"}
                      inputType={"switch"}
                    />
                  }
                  description={
                    "Determines whether the referral program is currently active."
                  }
                />{" "}
                <Content
                  title={"Unlimited Referrals"}
                  content={
                    <MyInput
                      inputSize={"middle"}
                      name={"referral.isUnlimited"}
                      inputType={"switch"}
                    />
                  }
                  description={
                    "Allow users to refer an unlimited number of people without cap."
                  }
                />
                <Content
                  title={"Points for Referred User"}
                  content={
                    <MyInput
                      inputSize={"middle"}
                      placeholder={"0.0"}
                      name={"referral.referredPoint"}
                      inputType={"number"}
                    />
                  }
                  description={"Points rewarded to the user who is referred."}
                />
                <Content
                  title={"Points for Referrer"}
                  content={
                    <MyInput
                      inputSize={"middle"}
                      placeholder={"0.0"}
                      name={"referral.referrerPoint"}
                      inputType={"number"}
                    />
                  }
                  description={
                    "Points rewarded to the user who refers someone."
                  }
                />
              </div>
            </div>
            {/*Esewa*/}
            <div className={"flex flex-col gap-2"}>
              <Title label={"Esewa Configuration"} />
              <div className={"flex flex-col gap-2"}>
                <Content
                  title={"eSewa Product Key"}
                  content={
                    <MyInput
                      inputSize={"middle"}
                      inputType={"password"}
                      placeholder={"eg: xyasasd asdfyasdfn asdhf"}
                      name={"esewa.productKey"}
                    />
                  }
                  description={
                    "Unique product key used to authenticate transactions with eSewa."
                  }
                />{" "}
                <Content
                  title={"eSewa Secret Key"}
                  content={
                    <MyInput
                      inputSize={"middle"}
                      inputType={"password"}
                      placeholder={"eg: xyasasd asdfyasdfn asdhf"}
                      name={"esewa.secretKey"}
                    />
                  }
                  description={
                    "Confidential key for secure communication with eSewa's API"
                  }
                />
              </div>
            </div>
            {/*AWS*/}
            <div className={"flex flex-col gap-2"}>
              <Title label={"AWS Configuration"} />
              <div className={"flex flex-col gap-2"}>
                <Content
                  title={"AWS S3 Bucket Name"}
                  content={
                    <MyInput inputSize={"middle"} name={"aws.bucketName"} />
                  }
                  description={
                    "Name of the S3 bucket where files and assets are stored."
                  }
                />
                <Content
                  title={"AWS Email Queue URL"}
                  content={
                    <MyInput inputSize={"middle"} name={"aws.emailQueueUrl"} />
                  }
                  description={
                    "URL of the SQS queue used for sending transactional emails."
                  }
                />{" "}
                <Content
                  title={"AWS Access Key ID"}
                  content={<MyInput inputSize={"middle"} name={"aws.key"} />}
                  description={
                    "Public access key used to authenticate AWS requests."
                  }
                />{" "}
                <Content
                  title={"AWS Secret Access Key"}
                  content={<MyInput inputSize={"middle"} name={"aws.secret"} />}
                  description={
                    "Private secret key used with the access key for AWS authentication."
                  }
                />{" "}
                <Content
                  title={"AWS Region"}
                  content={<MyInput inputSize={"middle"} name={"aws.region"} />}
                  description={
                    "Geographical region where AWS resources are hosted (e.g., us-east-1)."
                  }
                />
              </div>
            </div>{" "}
            {/*EMAIL*/}
            <div className={"flex flex-col gap-2"}>
              <Title label={"Email Configuration"} />
              <div className={"flex flex-col gap-2"}>
                <Content
                  title={"Support Email Address"}
                  content={
                    <MyInput
                      inputSize={"middle"}
                      name={"socialMedia.email.email"}
                    />
                  }
                  description={
                    "Email address used for contact or notifications from the system."
                  }
                />
              </div>
            </div>
            {/*Google*/}
            <div className={"flex flex-col gap-2"}>
              <Title label={"Google Configuration"} />
              <div className={"flex flex-col gap-2"}>
                <Content
                  title={"Google Client ID"}
                  content={
                    <MyInput
                      inputSize={"middle"}
                      name={"socialMedia.google.clientID"}
                    />
                  }
                  description={
                    "OAuth client ID used for Google login integration."
                  }
                />{" "}
                <Content
                  title={"Google Client Secret"}
                  content={
                    <MyInput
                      inputSize={"middle"}
                      name={"socialMedia.google.clientSecret"}
                    />
                  }
                  description={
                    "OAuth client secret used to securely authenticate with Google."
                  }
                />
              </div>
            </div>
            <MyFormSubmitButton />
          </Form>
        </Formik>
      </PageTemplate>
    </>
  );
}

export default EditSettingPage;
