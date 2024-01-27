import React from "react";
import { render } from "utils/test-utils";

import StudentDetailsPage from "../StudentDetailsPage";
import { StudentContext } from "../../context";
import { StudentInterface } from "../../../../interfaces";
const studentDetails: any = {
  id: "99ff82b2-736d-4c17-885a-f805d8f8f322",
  regd_no: "1700005",
  admitted_year: "2070",
  first_name: "Bibek",
  last_name: "Doe",
  middle_name: "kumar",
  name_in_nepali: "बिबेक",
  gender: "0",
  nationality: "173d7237-323b-448d-b555-0e93e79cc661",
  blood_group: "A-",
  father_name: null,
  mother_name: null,
  dob_bs: "2078-12-01",
  dob_ad: "2022-02-15",
  caste_id: "fe9c71ec-00f6-487b-a908-268ee942ad83",
  disability_id: "eae5cbdf-497a-4195-883b-1d8909b607c0",
  bank: null,
  account_no: null,
  mother_tongue: "d6fac439-09f2-4b9e-90dd-38c01ab7df29",
  ecd: null,
  ecd_type: null,
  ecd_number: null,
  vital_reg_no: null,
  national_id: "14-55-8997",
  birth_certificate_no: "14-549-879",
  permanent_address: "Jadibutti",
  temporary_address: "Kathmandu",
  email: "johnedoe102@gmail.com",
  contact_no: "9866123983",
  emergency_contact_person_name: "John",
  emergency_contact_person_relation: "Father",
  emergency_contact_person_contact_no: "9866123983",
  families: [
    {
      id: "99ff82b2-7abc-4720-a36e-aa3c785d2052",
      student_id: "99ff82b2-736d-4c17-885a-f805d8f8f322",
      year_id: "92d857d3-f8bd-48dd-ad4b-eee9bb2c62ad",
      name: "John Doe",
      contact_no: "9866123983",
      email: "johnedoe@gmail.com",
      occupation: {
        address: "Jadibutti",
      },
      relationship: null,
    },
  ],
  academic_histories: [
    {
      id: "99ff82b2-759d-4f5d-a3cb-ca956bff3364",
      student_id: "99ff82b2-736d-4c17-885a-f805d8f8f322",
      year_id: "92d857d3-f8bd-48dd-ad4b-eee9bb2c62ad",
      grade_id: "37ebf30a-27cf-408e-a2b9-fe4eddae307c",
      section_id: "64ac1062-265f-4eff-9cd1-2fbae2b56c4d",
      registration_no: "1700005",
      house_id: "c63f4ad0-f003-4716-a916-19da2a623734",
      stream_id: null,
      symbol_no: null,
      roll_no: "12",
      schooling_source: null,
      image:
        "http://45.115.219.39/file/61541db9-10ef-4847-8f3c-0e8142c6fa18/2f62b4ba4514152fe4983901ede62cfe836ee655f9a0005c3789da575724c4f9.jpg",
    },
  ],
  documents: [
    {
      id: "99ff82b2-79aa-40d3-8632-a0cd98fb1284",
      student_id: "99ff82b2-736d-4c17-885a-f805d8f8f322",
      year_id: "92d857d3-f8bd-48dd-ad4b-eee9bb2c62ad",
      document_type_id: "0be5615c-880f-48fe-9c92-6d2f7075ca50",
      document: [
        "http://45.115.219.39/file/61541db9-10ef-4847-8f3c-0e8142c6fa18/329cf9fc877dd8cfee0d07fc3912f8c9028cfe5d81eb28cd9de00fb620c37957.jpg",
      ],
    },
  ],
};
describe("Student details Page", () => {
  it("should render page", async function () {
    render(
      <StudentContext.Provider
        value={{
          students: [],
          studentDetails: studentDetails,
          isDetailsLoading: false,
          isLoading: false,
          handlers: {
            getStudentsHandler() {},
            getStudentDetailsHandler(itemID: string) {},
            editStudentHandler(values, actions, callback) {},
          },
        }}
      >
        <StudentDetailsPage />
      </StudentContext.Provider>
    );
  });
});
