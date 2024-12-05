import React, { useContext, useEffect } from "react";

import { PageTemplate } from "templates";

import { DepositContext } from "../context";

import { DepositTableColumn } from "../components";
import { AuthWrapper, MyButton, TableComponent } from "components";
import { BusinessPermissionEnum, IconTypeEnum } from "interfaces";
import { PageLinks } from "routes";
import { useNavigate } from "react-router-dom";
import { OptionContext } from "context";

function DepositPage() {
  const {
    lists,
    handlers: { getListsHandler },
  } = useContext(DepositContext);
  const {
    optionObjects: { studentOptionsObject },
    handlers: { getStudentDetailsHandler },
  } = useContext(OptionContext);
  const navigate = useNavigate();

  useEffect(() => {
    getListsHandler({});
  }, []);
  console.log(studentOptionsObject);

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

  const tableColumn = DepositTableColumn({});

  return (
    <PageTemplate
      title={"Student Deposit"}
      transparentBg
      breadcrumb={[
        {
          name: "Bill",
        },
      ]}
    >
      <div className={"flex flex-col gap-2"}>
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
        <TableComponent column={tableColumn} dataSource={lists} />
      </div>
    </PageTemplate>
  );
}

export default DepositPage;
