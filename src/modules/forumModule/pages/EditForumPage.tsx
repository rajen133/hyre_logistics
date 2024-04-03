import React, { useContext, useEffect, useMemo, useState } from "react";

import { Form, Formik } from "formik";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";

import {
  FormSubmitButtonsComponent,
  FormWrapperComponent,
  MySelectField,
  MyTextAreaInput,
  MyTextField,
} from "components";
import { PageLinks } from "routes";
import { AppContext, OptionContext } from "context";
import { PageTemplate } from "templates";
import {
  AssignmentInterface,
  ForumVisibilityEnum,
  IconTypeEnum,
  ParamsStringEnum,
  QueryStringEnum,
} from "interfaces";
import { decodeUserOptionsHandler, getIconHelper } from "utils";

import { ForumFormik } from "../helpers";
import { ForumContext } from "../context";

function EditForumPage() {
  const navigate = useNavigate();
  const [query] = useSearchParams();
  const params = useParams<ParamsStringEnum>();
  const item_id = params?.id;
  const assignmentID = query?.get(QueryStringEnum.ASSIGNMENT_ID);
  const AssignmentIcon = getIconHelper(IconTypeEnum.ASSIGNMENT);
  const [assignmentDetails, setAssignmentDetails] =
    useState<AssignmentInterface>();
  const {
    details,
    handlers: {
      getDetailsHandler,
      editForumHandler,
      getAssignmentDetailsHandler,
    },
  } = useContext(ForumContext);
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);
  const {
    options: { usersOptions },
    optionObjects: { subjectOptionsObject },
  } = useContext(OptionContext);

  useEffect(() => {
    if (item_id) {
      getDetailsHandler(item_id);
    }
    if (assignmentID) {
      (async () => {
        setLoadingState(true);
        const assignment = await getAssignmentDetailsHandler(assignmentID);
        setAssignmentDetails(assignment);
        setLoadingState(false);
      })();
    }
  }, [item_id, assignmentID]);
  const onSubmitHandler = async (values: any) => {
    await editForumHandler(values, {
      onSuccess(payload) {
        navigate(PageLinks.forum.my_list);
      },
    });
  };

  const formValues = useMemo(() => {
    if (item_id) {
      return ForumFormik?.initialValues(details);
    } else if (assignmentID) {
      return ForumFormik?.initialValues({
        title: assignmentDetails?.title,
        tags: [
          "assignment",
          subjectOptionsObject?.[assignmentDetails?.subject_id]?.name || "",
        ],
        tagged: assignmentDetails?.added_by
          ? [assignmentDetails?.added_by]
          : [],
        visibility: ForumVisibilityEnum.PRIVATE,
        resource_id: `assignment#${
          assignmentDetails?.assignment_id || assignmentDetails?.id
        }`,
      });
    } else {
      return ForumFormik?.initialValues();
    }
  }, [item_id, assignmentID, details, assignmentDetails]);

  return (
    <PageTemplate
      haveBackPath={{
        name: "Back",
        path: PageLinks.forum.list,
      }}
      title={
        assignmentID
          ? "Ask Assignment Related Question"
          : item_id
            ? "Edit question"
            : "Ask question"
      }
    >
      <Formik
        enableReinitialize
        initialValues={formValues}
        validationSchema={ForumFormik?.validationSchema}
        onSubmit={onSubmitHandler}
      >
        <Form className={"flex flex-col gap-4"}>
          {assignmentID && assignmentDetails && (
            <div
              className={"flex items-center gap-2 bg-gray-100 p-2 rounded-md"}
            >
              <div className={"text-blue-500 bg-white p-2 rounded-full"}>
                <AssignmentIcon />
              </div>
              <div className={"flex flex-col"}>
                <span className={"text-[14px]"}>
                  {assignmentDetails?.title?.slice(0, 60)}
                  {assignmentDetails?.title?.length > 60 && "..."}
                </span>
              </div>
            </div>
          )}
          <FormWrapperComponent
            title={"Title"}
            description={
              "Be specific and imagine you are asking a question to another person"
            }
          >
            <MyTextField name={"title"} placeholder={"Title"} />
          </FormWrapperComponent>
          <FormWrapperComponent
            title={"What are the details of your problem?"}
            description={
              "Introduce the problem and expand what you put on the title"
            }
          >
            <MyTextAreaInput name={"description"} type={"text-editor"} />
          </FormWrapperComponent>
          <FormWrapperComponent
            title={"Tags"}
            description={"Add tags to help categorize your content"}
          >
            <MySelectField
              option={{
                selectOptions: [],
              }}
              isCreatable
              name={"tags"}
            />
          </FormWrapperComponent>
          <FormWrapperComponent
            title={"Mention User"}
            description={
              "Your content has been mention with the following labels"
            }
          >
            <MySelectField
              option={{
                selectOptions: decodeUserOptionsHandler(usersOptions),
              }}
              name={"tagged"}
            />
          </FormWrapperComponent>
          <FormSubmitButtonsComponent />
        </Form>
      </Formik>
    </PageTemplate>
  );
}

export default EditForumPage;
