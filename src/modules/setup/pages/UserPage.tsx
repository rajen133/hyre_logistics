import React, { useContext, useEffect } from "react";
import {
  MyButton,
  MyTable,
  PageTemplate,
  UserProfileCard,
  MyMoreOption,
  MyConfirm,
} from "components";
import { IAdminUser, ITableColumns, AppIconType } from "interfaces";
import { UserContext } from "../context";
import { useQueryParams } from "hooks";

import { PageLinks } from "constant";
import { useNavigate } from "react-router-dom";
function UserPage() {
  const { isLoading, lists, getListHandler, deleteHandler } =
    useContext(UserContext);
  const { isActiveList, getResponsiveBackLink } = useQueryParams();
  const navigate = useNavigate();

  const fetchHandler = async () => {
    await getListHandler({
      toggleStatus: isActiveList ? "on" : "off",
    });
  };
  useEffect(() => {
    (async () => {
      await fetchHandler();
    })();
  }, [isActiveList]);

  const TableColumns: ITableColumns<IAdminUser>[] = [
    {
      title: "S.N.",
      render: (value, record, index) => {
        return `${index + 1}.`;
      },
    },
    {
      title: "Name",
      render: (value, record) => {
        return <UserProfileCard name={record?.customer?.name} />;
      },
    },
    {
      title: "Email",
      render: (value, record) => {
        return record?.customer?.email;
      },
    },

    {
      title: "More",
      render: (_, record) => (
        <MyMoreOption
          items={[
            {
              label: "Edit",
              onClick: () =>
                navigate(PageLinks.setup.edit(record?.customer?._id)),
            },
            {
              label: "Delete",
              onClick: () => {
                MyConfirm({
                  title: "Delete user?",
                  content: "This action cannot be undone.",
                  okText: "Delete",
                  cancelText: "Cancel",
                  okButtonProps: { danger: true },
                  cancelButtonProps: { type: "default" },
                  onOk: async () => {
                    await deleteHandler(record?.customer?._id, {
                      onSuccess: fetchHandler,
                    });
                  },
                });
              },
            },
          ]}
        />
      ),
    },
  ];

  return (
    <PageTemplate
      haveActiveInactiveSwitch
      backLink={getResponsiveBackLink()}
      title={"Users"}
      titleRightChildren={
        <>
          <MyButton
            variant={"outlined"}
            name={"Add"}
            size={"middle"}
            onClick={() => navigate(PageLinks.setup.create)}
            iconType={AppIconType.ADD}
          />
        </>
      }
    >
      <div>
        <MyTable
          isLoading={isLoading}
          columns={TableColumns}
          data={lists?.docs}
        />
      </div>
    </PageTemplate>
  );
}

export default UserPage;
