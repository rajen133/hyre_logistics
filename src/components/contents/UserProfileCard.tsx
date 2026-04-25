import { useState, useEffect } from "react";
import { Rate } from "antd";
import { UserIconPlaceholder } from "components";
import ViewFile from "./ViewFile";
import { UserType } from "interfaces";
import { useAppContext } from "context";
import { useAuthorization, useQueryParams } from "hooks";
import { ACCESS_REQUIREMENTS, PageLinks } from "constant";

export default function UserProfileCard({
  name,
  profile,
  rating,
  title,
  textClassName,
  link,
  hideProfile,
}: {
  name: { first?: string; last?: string };
  profile?: string;
  rating?: number;
  textClassName?: string;
  title?: string;
  hideProfile?: boolean;
  link?: {
    type: UserType;
    userId: string;
  };
}) {
  const { canAccessRequirement } = useAuthorization();
  const [errorOnLoadingImage, setErrorLoadingImage] = useState(false);

  const fullName = `${name?.first || ""} ${name?.last || ""}`.trim();

  const isLinkable =
    !!link?.userId &&
    (link?.type === UserType.USER
      ? canAccessRequirement(ACCESS_REQUIREMENTS.customers)
      : canAccessRequirement(ACCESS_REQUIREMENTS.readVendorDetail));
  const { goToWithReturnUrl } = useQueryParams();
  return (
    <div className=" flex items-center space-x-3">
      {hideProfile ? (
        <></>
      ) : !profile || errorOnLoadingImage ? (
        <UserIconPlaceholder />
      ) : (
        <ViewFile
          canPreview={false}
          name={[profile]}
          className={"max-h-8 max-w-8 rounded-full"}
          onError={(val) => setErrorLoadingImage(val)}
        />
      )}
      <div className={"flex flex-col"}>
        <span
          onClick={() =>
            isLinkable &&
            goToWithReturnUrl(PageLinks.dashboard.userProfile(link?.type, link?.userId))
          }
          className={`text-base font-medium ${textClassName} ${
            isLinkable && "cursor-pointer text-blue-500 hover:underline"
          }`}
        >
          {fullName}
        </span>
        {title && <span className={"text-xs text-ash-500"}>{title}</span>}
        {rating && <Rate className={"text-[12px]"} allowHalf value={rating} />}
      </div>
    </div>
  );
}
