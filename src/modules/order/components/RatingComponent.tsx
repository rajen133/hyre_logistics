import { Rate } from "antd";
import { useContext, useEffect } from "react";
import { RatingContext } from "context";
import { useApiManager, useAuthorization } from "hooks";
import { IOrder, PackageStatusEnum, ServiceEnum } from "interfaces";
import { Form, Formik } from "formik";
import { ReviewLabel } from "utils";
import { MyButton } from "components";

const RatingCard = ({ details }: { details: IOrder }) => {
  const { editHandler } = useContext(RatingContext);

  const { getRatingDetailsHandler, isRatingLoading, ratingDetails } =
    useApiManager();
  const { userDetails, isUser, isAdmin, isVendor } = useAuthorization();

  useEffect(() => {
    getRatingDetailsHandler(details?.activity);
  }, []);

  const isRatedByUser = ratingDetails?.customer;
  const isRatedByVendor = ratingDetails?.vendor;
  const canViewRating =
    !details?.isFIT &&
    details?.status === PackageStatusEnum.SHIPMENT_DELIVERED &&
    (ratingDetails?.vendor || ratingDetails?.customer);

  const onSubmitHandler = async (values: any) => {
    await editHandler(
      {
        activityID: details?.activity,
        rating: values?.rating,
        reviews: values?.review,
      },
      {
        onSuccess: async () => {
          await getRatingDetailsHandler(details?.activity);
        },
      },
    );
  };

  if (isRatingLoading) return null;

  const shouldShowForm =
    (isUser && !isRatedByUser) || (isVendor && !isRatedByVendor);

  const ratingSource = isUser
    ? ratingDetails?.customer
    : isVendor
      ? ratingDetails?.vendor
      : null;

  const renderAdminView = () => (
    <>
      {isRatedByUser && (
        <RatingDetails
          title="Customer Review"
          rating={ratingDetails?.customer?.rating}
          reviews={ratingDetails?.customer?.reviews}
        />
      )}
      {isRatedByVendor && (
        <RatingDetails
          title="Vendor Review"
          rating={ratingDetails?.vendor?.rating}
          reviews={ratingDetails?.vendor?.reviews}
        />
      )}
    </>
  );

  if (!canViewRating) {
    return <></>;
  }

  return (
    <div className="flex flex-col gap-4 p-4 bg-white rounded-3xl">
      {shouldShowForm ? (
        <RatingForm
          onSubmit={onSubmitHandler}
          details={details}
          userType={userDetails?.userType}
        />
      ) : ratingSource ? (
        <RatingDetails
          title="Your rating"
          rating={ratingSource?.rating}
          reviews={ratingSource?.reviews}
        />
      ) : isAdmin ? (
        renderAdminView()
      ) : undefined}
    </div>
  );
};

const RatingDetails = ({
  title,
  rating,
  reviews,
}: {
  title: string;
  rating: number;
  reviews: string[];
}) => (
  <div className="flex flex-col gap-2 rounded-3xl">
    <span className="text-base font-semibold">{title}</span>
    <Rate disabled value={rating} />
    <div className="flex flex-wrap gap-2 gap-y-2">
      {reviews?.map((e, key) => (
        <div className="text-xs bg-ash-100 px-2 py-1 rounded-full" key={key}>
          {e}
        </div>
      ))}
    </div>
  </div>
);

const RatingForm = ({
  onSubmit,
  details,
  userType,
}: {
  onSubmit: (values: any) => void;
  details: IOrder;
  userType: string;
}) => (
  <Formik initialValues={{ rating: 5, review: [] }} onSubmit={onSubmit}>
    {({ setFieldValue, values }) => {
      const serviceType = details?.vendor?.service || ServiceEnum.HYRE_CARGO;
      const ratingLabels =
        ReviewLabel?.[serviceType]?.[userType]?.[values?.rating] || [];

      return (
        <Form className="flex flex-col gap-2">
          <span className="text-left text-base font-semibold">
            Rate our vendor service
          </span>
          <div className="flex justify-start">
            <Rate
              value={values.rating}
              onChange={(val) => setFieldValue("rating", val)}
            />
          </div>

          {ratingLabels.length > 0 && (
            <div className="flex flex-col gap-2">
              <span className="text-sm font-semibold">Review</span>
              <div className="flex flex-wrap gap-4 gap-y-2">
                {ratingLabels.map((label, key) => {
                  const isSelected = values.review.includes(label);
                  const toggleSelection = () => {
                    const updated = isSelected
                      ? values.review.filter((val) => val !== label)
                      : [...values.review, label];
                    setFieldValue("review", updated);
                  };

                  return (
                    <button
                      type="button"
                      onClick={toggleSelection}
                      className={`text-xs ${
                        isSelected ? "bg-black text-white" : "bg-ash-100"
                      } cursor-pointer px-2 py-1 rounded-full`}
                      key={key}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <MyButton
            className="rounded-full mt-2"
            name="Submit"
            size="middle"
            htmlType="submit"
          />
        </Form>
      );
    }}
  </Formik>
);

export default RatingCard;
