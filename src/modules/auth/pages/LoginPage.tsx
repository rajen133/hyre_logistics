import React, { useState } from "react";
import { MyInput, MyMoreOption, MyTab } from "components";
import { Formik, Form } from "formik";

function LoginPage() {
  const [activeTab, setActiveTab] = useState("inactive");
  return (
    <div className={"p-10"}>
      <MyTab
        setActiveTab={setActiveTab}
        activeTab={activeTab}
        tabs={[
          {
            label: "Active",
            key: "active",
          },
          {
            label: "InActive",
            key: "inactive",
          },
        ]}
      />
      <div>
        <MyMoreOption
          items={[
            {
              label: "Update",
              onClick: () => {},
            },
            {
              label: "Delete",
              onClick: () => {},
            },
          ]}
        />
      </div>

      <Formik
        initialValues={{
          role: "user",
          permissions: ["user"],
          gender: "male",
          terms: true,
        }}
        onSubmit={() => {}}
      >
        <Form className={"p-20 flex flex-col gap-5"}>
          <MyInput
            isRequired
            placeholder={"Enter email"}
            name={"email"}
            label={"Email"}
          />{" "}
          <MyInput
            isRequired
            inputType={"password"}
            placeholder={"Enter password"}
            name={"password"}
            label={"Password"}
          />
          <MyInput
            isRequired
            inputType={"search"}
            placeholder={"Enter text"}
            name={"search"}
            label={"Search"}
          />{" "}
          <MyInput
            isRequired
            inputType={"select"}
            placeholder={"Select options"}
            name={"role"}
            label={"Roles"}
            options={[
              {
                value: "admin",
                label: "Admin",
              },
              {
                value: "user",
                label: "User",
              },
            ]}
          />
          <MyInput
            isRequired
            inputType={"select"}
            placeholder={"Select options"}
            name={"permissions"}
            label={"Permissions"}
            options={[
              {
                value: "admin",
                label: "Admin",
              },
              {
                value: "user",
                label: "User",
              },
            ]}
          />
          <MyInput
            isRequired
            inputType={"text-area"}
            placeholder={"Enter text"}
            name={"text-area"}
            label={"Text Areas"}
          />
          <MyInput
            isRequired
            inputType={"radio"}
            name={"gender"}
            label={"Gender"}
            radioOptions={[
              {
                label: "Male",
                value: "male",
              },
              {
                label: "Female",
                value: "female",
              },
            ]}
          />{" "}
          <MyInput
            isRequired
            inputType={"checkbox-group"}
            name={"gender-check"}
            label={"Gender Check"}
            radioOptions={[
              {
                label: "Male",
                value: "male",
              },
              {
                label: "Female",
                value: "female",
              },
            ]}
          />
          <MyInput
            isRequired
            inputType={"checkbox"}
            name={"terms"}
            label={"Accepts terms & conditions"}
          />
          <MyInput
            isRequired
            inputType={"date"}
            placeholder={"Enter text"}
            name={"text-date"}
            label={"Text date"}
          />
        </Form>
      </Formik>
    </div>
  );
}

export default LoginPage;
