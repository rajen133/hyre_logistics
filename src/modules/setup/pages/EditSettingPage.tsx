import React, { useContext, useState } from "react";
import { MyButton, MyFormSubmitButton, MyInput, MyModal, PageTemplate } from "components";
import { useQueryParams } from "hooks";
import { Form, Formik } from "formik";
import { SettingForm } from "../helpers";
import { useAppContext, UtilityContext } from "context";

type SettingFormValues = ReturnType<typeof SettingForm.initialValue>;

function EditSettingPage() {
  const queryParams = useQueryParams();
  const { getResponsiveBackLink } = queryParams;
  const appContext = useAppContext();
  const { setting } = appContext;
  const utilityContext = useContext(UtilityContext);

  const [isEditing, setIsEditing] = useState(false);
  const [pendingValues, setPendingValues] = useState<SettingFormValues | null>(null);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const onSubmit = (values: SettingFormValues) => {
    setPendingValues(values);
    setIsConfirmOpen(true);
  };

  const handleConfirmUpdate = async () => {
    if (!pendingValues) return;
    await utilityContext.editSystemSettingHandler(pendingValues, {
      onSuccess: async () => {
        await appContext.handler.getSettingsHandler();
        setIsEditing(false);
      },
    });
    setPendingValues(null);
    setIsConfirmOpen(false);
  };
  const Title = ({ label }: { label: string }) => {
    return <span className={"text-lg font-semibold"}>{label}</span>;
  };
  const Content = ({
    title,
    description,
    content,
    contentClassName = "",
  }: {
    title: string;
    description: string;
    content: React.ReactNode;
    contentClassName?: string;
  }) => {
    return (
      <div className={"flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between"}>
        <div className={"flex flex-col"}>
          <span className={"text-sm"}>{title}</span>
          <span className={"text-xs text-ash-500"}>{description}</span>
        </div>
        <div className={`w-full lg:w-[420px] ${contentClassName}`}>{content}</div>
      </div>
    );
  };
  const ViewContent = ({
    title,
    description,
    value,
  }: {
    title: string;
    description?: string;
    value: unknown;
  }) => {
    const hasValue = value !== undefined && value !== null && value !== "";
    const displayValue =
      value === true ? "Enabled" : value === false ? "Disabled" : hasValue ? String(value) : "-";
    return (
      <div className={"flex flex-col gap-1 lg:flex-row lg:items-center lg:justify-between"}>
        <div className={"flex flex-col"}>
          <span className={"text-sm"}>{title}</span>
          {description && <span className={"text-xs text-ash-500"}>{description}</span>}
        </div>
        <div className={"w-full text-sm text-ash-700 break-all lg:w-[420px] lg:text-right"}>
          {displayValue}
        </div>
      </div>
    );
  };
  const formatRecipientEmails = (value: string[] | string | undefined) =>
    Array.isArray(value) ? value.join(", ") : value || "-";
  return (
    <PageTemplate backLink={getResponsiveBackLink()} title={"System Settings"}>
      <>
        {!isEditing && (
          <div className={"flex flex-col gap-5 pb-5"}>
            <div className={"flex justify-end"}>
              <MyButton name={"Edit Settings"} onClick={() => setIsEditing(true)} />
            </div>
            <ViewContent
              title={"System Status"}
              description={"Enable or disable the entire referral system globally."}
              value={setting?.systemOn}
            />
            <div className={"flex flex-col gap-2"}>
              <Title label={"SMS Settings"} />
              <div className={"flex flex-col gap-2"}>
                <ViewContent
                  title={"Send Order SMS to Customers"}
                  description={
                    "Control SMS notifications sent to customers for order lifecycle events such as Booked, Cancelled, and Delivered."
                  }
                  value={setting?.sms?.shallSMSSendToCustomer}
                />
                <ViewContent
                  title={"Send Order SMS to Vendors"}
                  description={
                    "Control SMS notifications sent to vendors when a new order is created in the system."
                  }
                  value={setting?.sms?.shallSMSSendToVendor}
                />
              </div>
            </div>
            <div className={"flex flex-col gap-2"}>
              <Title label={"KYC Settings"} />
              <div className={"flex flex-col gap-2"}>
                <ViewContent
                  title={"Phone Verification Mandatory"}
                  description={
                    "Require Nepali phone OTP verification before a user can submit or edit KYC."
                  }
                  value={setting?.kyc?.phoneNumberVerificationMandatory ?? true}
                />
              </div>
            </div>
            <div className={"flex flex-col gap-2"}>
              <Title label={"Package Alert & Notification"} />
              <div className={"flex flex-col gap-2"}>
                <ViewContent
                  title={"Slack Notification Enabled"}
                  description={"Toggle Slack alerts for key Hyre package lifecycle events."}
                  value={setting?.packageAlertNotification?.enabled}
                />
                <ViewContent
                  title={"Slack Webhook URL"}
                  description={"Incoming webhook used for the #hyre-order-notification channel."}
                  value={setting?.packageAlertNotification?.slackWebhookUrl}
                />
              </div>
            </div>
            <div className={"flex flex-col gap-2"}>
              <Title label={"Contact Notifications"} />
              <div className={"flex flex-col gap-2"}>
                <ViewContent
                  title={"Recipient Emails"}
                  description={
                    "Contact form notifications are emailed to all configured recipients."
                  }
                  value={formatRecipientEmails(setting?.contactNotification?.recipientEmails)}
                />
                <ViewContent
                  title={"Slack Webhook URL"}
                  description={"Incoming webhook used for contact form notifications."}
                  value={setting?.contactNotification?.slackWebhookUrl}
                />
              </div>
            </div>
            {/*Referral*/}
            <div className={"flex flex-col gap-2"}>
              <Title label={"Referral Configurations"} />
              <div className={"flex flex-col gap-2"}>
                <ViewContent
                  title={"Referral Feature Activated"}
                  description={"Determines whether the referral program is currently active."}
                  value={setting?.referral?.isActivated}
                />
                <ViewContent
                  title={"Unlimited Referrals"}
                  description={"Allow users to refer an unlimited number of people without cap."}
                  value={setting?.referral?.isUnlimited}
                />
                <ViewContent
                  title={"Points for Referred User"}
                  description={"Points rewarded to the user who is referred."}
                  value={setting?.referral?.referredPoint}
                />
                <ViewContent
                  title={"Points for Referrer"}
                  description={"Points rewarded to the user who refers someone."}
                  value={setting?.referral?.referrerPoint}
                />
              </div>
            </div>
            {/*Esewa*/}
            <div className={"flex flex-col gap-2"}>
              <Title label={"Esewa Configuration"} />
              <div className={"flex flex-col gap-2"}>
                <ViewContent
                  title={"eSewa Product Key"}
                  description={"Unique product key used to authenticate transactions with eSewa."}
                  value={setting?.esewa?.productKey}
                />
                <ViewContent
                  title={"eSewa Secret Key"}
                  description={"Confidential key for secure communication with eSewa's API"}
                  value={setting?.esewa?.secretKey}
                />
              </div>
            </div>
            {/*AWS*/}
            <div className={"flex flex-col gap-2"}>
              <Title label={"AWS Configuration"} />
              <div className={"flex flex-col gap-2"}>
                <ViewContent
                  title={"AWS Access Key ID"}
                  description={"Public access key used to authenticate AWS requests."}
                  value={setting?.aws?.key}
                />
                <ViewContent
                  title={"AWS Secret Access Key"}
                  description={
                    "Private secret key used with the access key for AWS authentication."
                  }
                  value={setting?.aws?.secret}
                />
                <ViewContent
                  title={"AWS Region"}
                  description={
                    "Geographical region where AWS resources are hosted (e.g., us-east-1)."
                  }
                  value={setting?.aws?.region}
                />
                <div className={"pt-2 text-sm font-semibold"}>S3</div>
                <ViewContent
                  title={"S3 Storage Bucket"}
                  description={"Bucket used for storing application uploads and assets."}
                  value={setting?.aws?.s3?.storageBucket}
                />
                <ViewContent
                  title={"S3 Region"}
                  description={"Region where the S3 bucket is provisioned."}
                  value={setting?.aws?.s3?.region}
                />
                <div className={"pt-2 text-sm font-semibold"}>SES</div>
                <ViewContent
                  title={"SES OTP Email Address"}
                  description={"Sender address used for OTP delivery."}
                  value={setting?.aws?.ses?.otpEmailAddress}
                />
                <ViewContent
                  title={"SES System Email Address"}
                  description={"Sender address used for system emails."}
                  value={setting?.aws?.ses?.systemEmailAddress}
                />
                <ViewContent
                  title={"SES Region"}
                  description={"Region where SES is configured for sending."}
                  value={setting?.aws?.ses?.region}
                />
              </div>
            </div>
            {/*EMAIL*/}
            <div className={"flex flex-col gap-2"}>
              <Title label={"Email Configuration"} />
              <div className={"flex flex-col gap-2"}>
                <ViewContent
                  title={"Support Email Address"}
                  description={"Email address used for contact or notifications from the system."}
                  value={setting?.socialMedia?.email?.email}
                />
              </div>
            </div>
            {/*Google*/}
            <div className={"flex flex-col gap-2"}>
              <Title label={"Google Configuration"} />
              <div className={"flex flex-col gap-2"}>
                <ViewContent
                  title={"Google Client ID"}
                  description={"OAuth client ID used for Google login integration."}
                  value={setting?.socialMedia?.google?.clientID}
                />
                <ViewContent
                  title={"Google Client Secret"}
                  description={"OAuth client secret used to securely authenticate with Google."}
                  value={setting?.socialMedia?.google?.clientSecret}
                />
              </div>
            </div>
          </div>
        )}
        {isEditing && (
          <Formik
            enableReinitialize
            initialValues={SettingForm.initialValue(setting)}
            validationSchema={SettingForm.validationSchema}
            onSubmit={onSubmit}
          >
            <Form className={"flex flex-col gap-5 pb-5"}>
              <Content
                title={"System Status"}
                description={"Enable or disable the entire referral system globally."}
                contentClassName={"w-auto lg:w-auto"}
                content={<MyInput inputSize={"large"} name={"systemOn"} inputType={"switch"} />}
              />
              <div className={"flex flex-col gap-2"}>
                <Title label={"SMS Settings"} />
                <div className={"flex flex-col gap-2"}>
                  <Content
                    title={"Send Order SMS to Customers"}
                    description={
                      "Control SMS notifications sent to customers for order lifecycle events such as Booked, Cancelled, and Delivered."
                    }
                    contentClassName={"w-auto lg:w-auto"}
                    content={
                      <MyInput
                        inputSize={"large"}
                        name={"sms.shallSMSSendToCustomer"}
                        inputType={"switch"}
                      />
                    }
                  />
                  <Content
                    title={"Send Order SMS to Vendors"}
                    description={
                      "Control SMS notifications sent to vendors when a new order is created in the system."
                    }
                    contentClassName={"w-auto lg:w-auto"}
                    content={
                      <MyInput
                        inputSize={"large"}
                        name={"sms.shallSMSSendToVendor"}
                        inputType={"switch"}
                      />
                    }
                  />
                </div>
              </div>
              <div className={"flex flex-col gap-2"}>
                <Title label={"KYC Settings"} />
                <div className={"flex flex-col gap-2"}>
                  <Content
                    title={"Phone Verification Mandatory"}
                    description={
                      "Require Nepali phone OTP verification before a user can submit or edit KYC."
                    }
                    contentClassName={"w-auto lg:w-auto"}
                    content={
                      <MyInput
                        inputSize={"large"}
                        name={"kyc.phoneNumberVerificationMandatory"}
                        inputType={"switch"}
                      />
                    }
                  />
                </div>
              </div>
              <div className={"flex flex-col gap-2"}>
                <Title label={"Package Alert & Notification"} />
                <div className={"flex flex-col gap-2"}>
                  <Content
                    title={"Slack Notification Enabled"}
                    description={"Toggle Slack alerts for key Hyre package lifecycle events."}
                    contentClassName={"w-auto lg:w-auto"}
                    content={
                      <MyInput
                        inputSize={"large"}
                        name={"packageAlertNotification.enabled"}
                        inputType={"switch"}
                      />
                    }
                  />
                  <Content
                    title={"Slack Webhook URL"}
                    description={
                      "Incoming webhook used for the dedicated #hyre-order-notification channel."
                    }
                    content={
                      <MyInput
                        inputSize={"large"}
                        name={"packageAlertNotification.slackWebhookUrl"}
                        placeholder={"https://hooks.slack.com/services/..."}
                      />
                    }
                  />
                </div>
              </div>
              <div className={"flex flex-col gap-2"}>
                <Title label={"Contact Notifications"} />
                <div className={"flex flex-col gap-2"}>
                  <Content
                    title={"Recipient Emails"}
                    description={
                      "Enter one or more email addresses separated by commas for contact form alerts."
                    }
                    content={
                      <MyInput
                        inputSize={"large"}
                        inputType={"text-area"}
                        name={"contactNotification.recipientEmails"}
                        placeholder={"ops@hyre.com.np, support@hyre.com.np"}
                        maxLength={500}
                        autoSize={{ minRows: 2, maxRows: 4 }}
                      />
                    }
                  />
                  <Content
                    title={"Slack Webhook URL"}
                    description={"Incoming webhook used for contact form notifications."}
                    content={
                      <MyInput
                        inputSize={"large"}
                        name={"contactNotification.slackWebhookUrl"}
                        placeholder={"https://hooks.slack.com/services/..."}
                      />
                    }
                  />
                </div>
              </div>
              {/*Referral*/}
              <div className={"flex flex-col gap-2"}>
                <Title label={"Referral Configurations"} />
                <div className={"flex flex-col gap-2"}>
                  <Content
                    title={"Referral Feature Activated"}
                    contentClassName={"w-auto lg:w-auto"}
                    content={
                      <MyInput
                        inputSize={"large"}
                        name={"referral.isActivated"}
                        inputType={"switch"}
                      />
                    }
                    description={"Determines whether the referral program is currently active."}
                  />{" "}
                  <Content
                    title={"Unlimited Referrals"}
                    contentClassName={"w-auto lg:w-auto"}
                    content={
                      <MyInput
                        inputSize={"large"}
                        name={"referral.isUnlimited"}
                        inputType={"switch"}
                      />
                    }
                    description={"Allow users to refer an unlimited number of people without cap."}
                  />
                  <Content
                    title={"Points for Referred User"}
                    content={
                      <MyInput
                        inputSize={"large"}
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
                        inputSize={"large"}
                        placeholder={"0.0"}
                        name={"referral.referrerPoint"}
                        inputType={"number"}
                      />
                    }
                    description={"Points rewarded to the user who refers someone."}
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
                        inputSize={"large"}
                        inputType={"password"}
                        placeholder={"eg: xyasasd asdfyasdfn asdhf"}
                        name={"esewa.productKey"}
                      />
                    }
                    description={"Unique product key used to authenticate transactions with eSewa."}
                  />{" "}
                  <Content
                    title={"eSewa Secret Key"}
                    content={
                      <MyInput
                        inputSize={"large"}
                        inputType={"password"}
                        placeholder={"eg: xyasasd asdfyasdfn asdhf"}
                        name={"esewa.secretKey"}
                      />
                    }
                    description={"Confidential key for secure communication with eSewa's API"}
                  />
                </div>
              </div>
              {/*AWS*/}
              <div className={"flex flex-col gap-2"}>
                <Title label={"AWS Configuration"} />
                <div className={"flex flex-col gap-2"}>
                  <Content
                    title={"AWS Access Key ID"}
                    content={<MyInput inputSize={"large"} name={"aws.key"} />}
                    description={"Public access key used to authenticate AWS requests."}
                  />{" "}
                  <Content
                    title={"AWS Secret Access Key"}
                    content={
                      <MyInput inputSize={"large"} inputType={"password"} name={"aws.secret"} />
                    }
                    description={
                      "Private secret key used with the access key for AWS authentication."
                    }
                  />{" "}
                  <Content
                    title={"AWS Region"}
                    content={<MyInput inputSize={"large"} name={"aws.region"} />}
                    description={
                      "Geographical region where AWS resources are hosted (e.g., us-east-1)."
                    }
                  />
                  <div className={"pt-2 text-sm font-semibold"}>S3</div>
                  <Content
                    title={"S3 Storage Bucket"}
                    content={<MyInput inputSize={"large"} name={"aws.s3.storageBucket"} />}
                    description={"Bucket used for storing application uploads and assets."}
                  />
                  <Content
                    title={"S3 Region"}
                    content={<MyInput inputSize={"large"} name={"aws.s3.region"} />}
                    description={"Region where the S3 bucket is provisioned."}
                  />
                  <div className={"pt-2 text-sm font-semibold"}>SES</div>
                  <Content
                    title={"SES OTP Email Address"}
                    content={<MyInput inputSize={"large"} name={"aws.ses.otpEmailAddress"} />}
                    description={"Sender address used for OTP delivery."}
                  />
                  <Content
                    title={"SES System Email Address"}
                    content={<MyInput inputSize={"large"} name={"aws.ses.systemEmailAddress"} />}
                    description={"Sender address used for system emails."}
                  />
                  <Content
                    title={"SES Region"}
                    content={<MyInput inputSize={"large"} name={"aws.ses.region"} />}
                    description={"Region where SES is configured for sending."}
                  />
                </div>
              </div>{" "}
              {/*EMAIL*/}
              <div className={"flex flex-col gap-2"}>
                <Title label={"Email Configuration"} />
                <div className={"flex flex-col gap-2"}>
                  <Content
                    title={"Support Email Address"}
                    content={<MyInput inputSize={"large"} name={"socialMedia.email.email"} />}
                    description={"Email address used for contact or notifications from the system."}
                  />
                </div>
              </div>
              {/*Google*/}
              <div className={"flex flex-col gap-2"}>
                <Title label={"Google Configuration"} />
                <div className={"flex flex-col gap-2"}>
                  <Content
                    title={"Google Client ID"}
                    content={<MyInput inputSize={"large"} name={"socialMedia.google.clientID"} />}
                    description={"OAuth client ID used for Google login integration."}
                  />{" "}
                  <Content
                    title={"Google Client Secret"}
                    content={
                      <MyInput inputSize={"large"} name={"socialMedia.google.clientSecret"} />
                    }
                    description={"OAuth client secret used to securely authenticate with Google."}
                  />
                </div>
              </div>
              <MyFormSubmitButton />
            </Form>
          </Formik>
        )}
        {isConfirmOpen && (
          <MyModal
            title={"Confirm Update"}
            onCancel={() => {
              setIsConfirmOpen(false);
              setPendingValues(null);
            }}
          >
            <div className={"flex flex-col gap-4"}>
              <span className={"text-sm text-ash-600"}>
                This will update system-wide settings and may affect live users. Are you sure you
                want to continue?
              </span>
              <div className={"flex justify-end gap-2"}>
                <MyButton
                  variant={"outlined"}
                  name={"Cancel"}
                  onClick={() => {
                    setIsConfirmOpen(false);
                    setPendingValues(null);
                  }}
                />
                <MyButton name={"Confirm Update"} onClick={() => void handleConfirmUpdate()} />
              </div>
            </div>
          </MyModal>
        )}
      </>
    </PageTemplate>
  );
}

export default EditSettingPage;
