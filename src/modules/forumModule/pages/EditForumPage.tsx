import React, { useContext, useEffect } from "react";

import { Form, Formik } from "formik";
import { useNavigate, useParams } from "react-router-dom";

import {
  FormSubmitButtonsComponent,
  FormWrapperComponent,
  MySelectField,
  MyTextAreaInput,
  MyTextField,
} from "components";
import { PageLinks } from "routes";
import { OptionContext } from "context";
import { PageTemplate } from "templates";
import { ParamsStringEnum } from "interfaces";
import { decodeUserOptionsHandler } from "utils";

import { ForumFormik } from "../helpers";
import { ForumContext } from "../context";

function EditForumPage() {
  const navigate = useNavigate();
  const query = useParams<ParamsStringEnum>();
  const item_id = query?.id;
  const {
    details,
    handlers: { getDetailsHandler, editForumHandler },
  } = useContext(ForumContext);
  const {
    options: { usersOptions },
  } = useContext(OptionContext);

  useEffect(() => {
    if (item_id) {
      getDetailsHandler(item_id);
    }
  }, [item_id]);
  const onSubmitHandler = async (values: any) => {
    await editForumHandler(values, {
      onSuccess(payload) {
        navigate(PageLinks.forum.details(payload?.id));
      },
    });
  };

  return (
    <PageTemplate
      haveBackPath={{
        name: "Back",
        path: PageLinks.forum.list,
      }}
      title={item_id ? "Edit question" : "Ask question"}
    >
      <Formik
        enableReinitialize
        initialValues={ForumFormik?.initialValues(item_id && details)}
        validationSchema={ForumFormik?.validationSchema}
        onSubmit={onSubmitHandler}
      >
        <Form className={"flex flex-col gap-4"}>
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
