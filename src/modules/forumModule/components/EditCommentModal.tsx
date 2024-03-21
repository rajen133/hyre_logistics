import React, { useContext } from "react";
import * as yup from "yup";

import {
  BoxModal,
  FormSubmitButtonsComponent,
  MyTextAreaInput,
} from "components";
import { Form, Formik } from "formik";

import { CommentPayloadInterface } from "../context/interface";

import { ForumContext } from "../context";
interface PropsInterface extends CommentPayloadInterface {
  onCloseHandler?(): any;
}
function EditCommentModal({
  comment_id,
  comments,
  onCloseHandler,
  type,
  action,
  reply_id,
  forum_id,
}: PropsInterface) {
  const {
    handlers: { commentHandler },
  } = useContext(ForumContext);
  const onSubmitHandler = (values: any) => {
    commentHandler(
      {
        comments: values?.comments,
        action,
        type,
        comment_id,
        reply_id,
        forum_id,
      },
      {
        onSuccess(payload) {
          typeof onCloseHandler == "function" && onCloseHandler();
        },
      },
    );
  };
  const title = (() => {
    if (type === "comment") {
      if (action === "edit") {
        return "Edit your answer";
      } else {
        return "Your answer";
      }
    }
    if (type === "reply") {
      if (action === "edit") {
        return "Edit your reply";
      } else {
        return "Write your reply";
      }
    }
  })();

  return (
    <Formik
      initialValues={{ comments: comments || "" }}
      validationSchema={yup?.object().shape({
        comments: yup.string().required("Comment field is required"),
      })}
      onSubmit={onSubmitHandler}
    >
      <Form className={"flex flex-col"}>
        <div>{title}</div>
        <MyTextAreaInput type={"text-editor"} name={"comments"} />
        <FormSubmitButtonsComponent
          haveCancelButton={typeof onCloseHandler === "function"}
          size={"sm"}
          cancelButton={{
            handler() {
              onCloseHandler();
            },
            disable: true,
          }}
        />
      </Form>
    </Formik>
  );
}

export default EditCommentModal;
