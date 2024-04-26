import React, { useContext, useEffect, useState } from "react";

import { PageTemplate } from "templates";
import { getBillSettingScopeHandler } from "utils";
import {
  BillSettingScopeEnum,
  BillSettingTypeEnum,
  IconTypeEnum,
} from "interfaces";
import {
  FilterComponent,
  MyButton,
  TabComponent,
  TableComponent,
} from "components";

import { BillSettingTableColumn } from "../components";
import { BillSettingContext } from "../context";
import { useNavigate } from "react-router-dom";
import { PageLinks } from "routes";

function BillSettingPage() {
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(BillSettingContext);
  const [activeSettingType, setActiveSettingType] =
    useState<BillSettingTypeEnum>();
  const [defaultScope, setScope] = useState(BillSettingScopeEnum.ALL);
  const navigate = useNavigate();
  const query = {
    type: activeSettingType,
    scope: defaultScope,
  };

  const TableColumns = BillSettingTableColumn({
    query: query,
    scope: defaultScope,
  });
  useEffect(() => {
    getListsHandler(query);
  }, [activeSettingType, defaultScope]);
  const onFilterSubmitHandler = (scope: any) => {
    setScope(scope);
  };

  return (
    <PageTemplate
      title={"Bill Settings"}
      breadcrumb={[
        {
          name: "Invoice",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <div className={"flex justify-end"}>
          <MyButton
            size={"sm"}
            name={"Create"}
            colorType={"dark_blue"}
            iconType={IconTypeEnum.ADD}
            onClick={() => navigate(PageLinks.billSetting.create)}
          />
        </div>
        <TabComponent
          tabs={[
            {
              title: "Fine",
              pathName: activeSettingType,
            },
          ]}
          control={"state"}
          stateControl={{
            activeTab: activeSettingType,
            setActiveTabHandler(name: any) {
              setActiveSettingType(name);
            },
          }}
        />
        <FilterComponent
          inputFields={{
            customSelectFields: [
              {
                label: "Scope",
                name: "scope",
                defaultValue: BillSettingScopeEnum.ALL,
                options: getBillSettingScopeHandler(),
                callbackHandler(value): any {
                  onFilterSubmitHandler(value);
                },
              },
            ],
          }}
          configuration={{
            hideSubmitButton: true,
            inputNumberColumns: 4,
            hideSubmitValuesInQuery: true,
          }}
        />
        <div>
          <TableComponent
            loading={{
              isLoading: isLoading,
            }}
            column={TableColumns}
            dataSource={lists}
          />
        </div>
      </div>
    </PageTemplate>
  );
}

export default BillSettingPage;
