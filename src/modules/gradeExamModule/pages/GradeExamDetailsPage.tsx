import React, { useContext, useEffect } from "react";
import { useParams } from "react-router-dom";

import { PageTemplate } from "templates";
import { ParamsStringEnum } from "interfaces";
import { AppContext } from "context";

import { DataContext } from "../context";
import { GradeExamDetails } from "../components";

function GradeExamDetailsPage() {
  const params = useParams<ParamsStringEnum>();
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);
  const {
    handlers: { getDetailsHandler },
  } = useContext(DataContext);

  const editID = params.id;

  useEffect(() => {
    (async () => {
      setLoadingState(true);
      await Promise.all([editID && getDetailsHandler(editID)]);
      setLoadingState(false);
    })();
  }, [editID]);

  return (
    <PageTemplate
      title={"Grade Exam"}
      breadcrumb={[
        {
          name: "Grade Exam",
        },
        {
          name: "Details",
        },
      ]}
    >
      <GradeExamDetails />
    </PageTemplate>
  );
}

export default GradeExamDetailsPage;
