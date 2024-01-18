import React, { useContext, useEffect } from "react";

import { Form, Formik, useFormikContext } from "formik";
import { useNavigate } from "react-router-dom";

import { PageLinks } from "routes";
import { AppContext, OptionContext } from "context";
import {
  BoxModal,
  FormSubmitButtonsComponent,
  MySelectField,
  MyTextField,
} from "components";
import { decodeBookOptionsHandler } from "utils";
import { BookDataContext } from "../context";
import { BookQuantityFormikValue } from "../helpers";
import { usePageQueryHook } from "hooks";

function AddBookQuantityModal() {
  const navigate = useNavigate();
  const { book_id } = usePageQueryHook();
  const {
    handlers: { setLoadingState, setErrorState },
  } = useContext(AppContext);
  const {
    options: {},
  } = useContext(OptionContext);
  const {
    details,
    handlers: { editDetailsHandler, getListsHandler },
  } = useContext(BookDataContext);
  const closeHandler = () => {
    navigate(PageLinks.book.list);
  };
  const onSubmitHandler = async (values) => {
    try {
      setLoadingState(true);
      let payload = {
        id: values?.id,
        quantity: values?.quantity + values?.new_quantity,
        name: details?.name,
        condition: details?.condition,
      };
      editDetailsHandler(payload, null, {
        onSuccess() {
          getListsHandler({});
          closeHandler();
        },
      });
    } catch (err) {
      setErrorState(true, err?.message);
    } finally {
      setLoadingState(false);
    }
  };
  return (
    <BoxModal closeHandler={closeHandler} title={"Book Quantity"}>
      <Formik
        enableReinitialize
        initialValues={BookQuantityFormikValue.initialValues({
          id: book_id,
        })}
        validationSchema={BookQuantityFormikValue.validationSchema}
        onSubmit={onSubmitHandler}
      >
        <Form className={"flex flex-col gap-4"}>
          <BookQuantityForm />
          <FormSubmitButtonsComponent />
        </Form>
      </Formik>
    </BoxModal>
  );
}

function BookQuantityForm() {
  const {
    details,
    handlers: { getDetailsHandler },
  } = useContext(BookDataContext);
  const {
    options: { bookOptions },
  } = useContext(OptionContext);
  const { values, setFieldValue } = useFormikContext<any>();
  useEffect(() => {
    if (values?.id) {
      getDetailsHandler(values?.id);
    } else {
      setFieldValue("quantity", 0);
    }
  }, [values?.id]);
  useEffect(() => {
    if (values?.id && details) {
      setFieldValue("quantity", details?.quantity || 0);
    }
  }, [details, values?.id]);

  return (
    <div className={"flex flex-col gap-4"}>
      <MySelectField
        option={{ selectOptions: decodeBookOptionsHandler(bookOptions) }}
        name={"id"}
        label={"Book"}
        isRequired
      />
      <MyTextField
        isRequired
        type={"number"}
        name={"new_quantity"}
        placeholder={"eg: 1"}
        label={"New Stock"}
      />
      {values?.id && (
        <div
          className={
            "flex flex-col gap-2 bg-gray-50 rounded-md p-2 px-5 text-[14px]"
          }
        >
          <div className={"grid grid-cols-3"}>
            <span>Stock</span>
            <div className={"col-span-2 text-right"}>
              <span>{values?.quantity}</span>
            </div>
          </div>
          {values?.new_quantity && (
            <div className={"grid grid-cols-3"}>
              <span>New Stock</span>
              <div
                className={
                  "col-span-2 text-right font-displaySemiBold text-green-500"
                }
              >
                <span>+ {Math.abs(values?.new_quantity)}</span>
              </div>
            </div>
          )}
          <hr />
          <div className={"grid grid-cols-3 font-displaySemiBold"}>
            <span>Total Stock</span>
            <div className={"col-span-2 text-right"}>
              <span>{values?.new_quantity + values?.quantity}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
export default AddBookQuantityModal;
