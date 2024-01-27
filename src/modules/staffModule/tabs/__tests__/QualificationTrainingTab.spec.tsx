import React from "react";
import { render } from "utils/test-utils";
import { StaffContext } from "../../context";
import { QualificationTrainingTab } from "../";

const StaffDetails: any = {
  id: "9a2da379-f87b-48eb-8155-acb631b208d8",
  hired_year: 2059,
  staff_regd_no: "1590001",
  first_name: "Pratishtha",
  last_name: "Oli",
  name_in_nepali: "Pratishtha Oli",
  gender: 0,
  father_name: "joHN",
  mother_name: "DOE",
  dob_bs: "2059-02-02",
  dob_ad: "2002-04-16",
  year_of_retirement: null,
  caste_id: "1d3e791a-5159-4bbe-8330-2b4393a5b2b4",
  disability_id: "f953071b-032f-422f-ac5c-2079a643765e",
  bank_id: "f60cb6a4-5355-45ca-b5f3-c9448085a039",
  account_no: "00000000",
  mother_tongue: "e797bd62-827e-40d6-a156-8f58cdeff2ad",
  nationality: "173d7237-323b-448d-b555-0e93e79cc661",
  citizenship_no: "22222222",
  district_id: null,
  marital_status: 0,
  spouse_name: "ASDF",
  will_person: null,
  contact_no: "9744102252",
  email: "pratishtha@gmai.com",
  staff_type_id: "0a8a26eb-9f45-4ef7-9b17-a482f331fea8",
  license_no: "jkhjh0002",
  insurance_no: "0000000",
  pf_no: "0000000",
  trk_no: "0000000",
  pan_no: "0000000",
  cit_no: "0000000",
  address: null,
  hired_by: "cda5ddd0-c0fb-4f41-98c4-365d39b70baf",
  appointed_date: "2023-09-21",
  image: null,
  teaching_language: null,
  middle_name: null,
  license_issued_date: "2023-09-09",
  permanent_address: "Baneshwor",
  temporary_address: "ASDF",
  emergency_contact_person_name: "Heor",
  emergency_contact_person_relation: "Father",
  emergency_contact_person_contact_no: "9855123986",
  professional_details: {
    id: "9a2da379-fab0-4265-a561-c568e1e5892a",
    staff_id: "9a2da379-f87b-48eb-8155-acb631b208d8",
    year_id: "92d857d3-f8bd-48dd-ad4b-eee9bb2c62ad",
    appointed_on: null,
    promoted_on: null,
    promotion_type: null,
    level_id: "16610765-bb3e-420f-9156-3b7aea2d1e1c",
    rank_id: "a94435bd-f0bf-4ffd-9624-831b2f529616",
    position_id: "1a6e0dd6-995c-4d4a-bb1c-5310e0ca92dc",
    type: null,
    previous_grade: null,
    current_grade: null,
    appointed_subject: null,
    major_subject: null,
  },
  academic_details: [
    {
      id: "9a2da379-fc16-4336-b2fa-8627f1617573",
      staff_id: "9a2da379-f87b-48eb-8155-acb631b208d8",
      qualification: "216cf33d-8769-45a9-9da9-c813221bc0b7",
      university_or_board: "NEB",
      passed_year: "2079",
      stream_id: "0b3262f3-f774-41f9-bba3-f038eb8991d2",
      division: "1st",
    },
  ],
  training_details: [
    {
      id: "9a2da379-fd98-4e17-ae19-d1cca6609dcf",
      training_type: "10380ac4-fb54-4dd1-a23d-33842bbab282",
      training_year: "2079",
      subject_id: "4980d75b-732c-401e-ae40-1cc2507b3e27",
      duration: "1",
      from: "2023-09-14",
      to: "2023-09-21",
      level_id: null,
      rank: null,
      staff_id: "9a2da379-f87b-48eb-8155-acb631b208d8",
      organizer: "Orchid",
    },
  ],
  professional_experiences: [
    {
      id: "9a2da379-ff23-482a-a979-7006d3b7d5d6",
      staff_id: "9a2da379-f87b-48eb-8155-acb631b208d8",
      organization: "Orhcid",
      district_id: null,
      appoint_date: null,
      decision_date: null,
      level_id: "112f231d-f31f-423a-a9a2-b4938ccd1e39",
      rank_id: "c819df76-afe3-4860-8608-6549f6eb5959",
      position_id: "16610765-bb3e-420f-9156-3b7aea2d1e1c",
      staff_type_id: null,
      from: "2023-09-22",
      to: "2023-09-23",
    },
  ],
  documents: [
    {
      id: "9a2da37a-008e-48be-a8c9-d5cf6db7bd93",
      staff_id: "9a2da379-f87b-48eb-8155-acb631b208d8",
      year_id: "92d857d3-f8bd-48dd-ad4b-eee9bb2c62ad",
      document_type_id: "0be5615c-880f-48fe-9c92-6d2f7075ca50",
      document:
        '["http:\\/\\/45.115.219.39\\/file\\/61541db9-10ef-4847-8f3c-0e8142c6fa18\\/a06064ab456fab48cab75b4bdf3cf5539cfed0ccab7a9a49e71622fec23be4a3.png"]',
    },
  ],
};

describe("<ExperienceTab/>", () => {
  it("should render ExperienceTab", () => {
    const { container } = render(
      <StaffContext.Provider
        value={{
          staffs: [],
          staffDetails: StaffDetails,
          handlers: {
            getStaffsHandler(query) {},
            getStaffDetailsHandler(itemID) {},
            deleteStaffHandler(itemID, callback) {},
            editStaffHandler(values, actions, callback) {},
          },
          isLoading: false,
          isDetailsLoading: false,
        }}
      >
        <QualificationTrainingTab />
      </StaffContext.Provider>
    );
    expect(container).toBeInTheDocument();
  });
});
