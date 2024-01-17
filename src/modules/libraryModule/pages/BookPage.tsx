import React, { useContext, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { PageTemplate } from "templates";
import { MyButton, TableComponent } from "components";
import { IconTypeEnum } from "interfaces";
import { PageLinks } from "routes";

import { BookColumns } from "../components";
import { BookDataContext } from "../context";

function BookPage() {
  const navigate = useNavigate();
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(BookDataContext);

  const ExamTypesTable = BookColumns({});

  useEffect(() => {
    getListsHandler({});
  }, []);
  return (
    <PageTemplate
      title={"Book"}
      breadcrumb={[
        {
          name: "Library",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <div className={"flex justify-between items-center"}>
          <div></div>
          <MyButton
            colorType={"primary"}
            name={"Add"}
            iconType={IconTypeEnum.ADD}
            onClick={() => navigate(PageLinks.book.create)}
          />
        </div>
        <TableComponent
          loading={{
            isLoading: isLoading,
          }}
          column={ExamTypesTable}
          dataSource={lists}
        />
      </div>
    </PageTemplate>
  );
}

export default BookPage;
