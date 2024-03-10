import React, { useContext } from "react";
import { AppContext, OptionContext } from "context";
import { StudentIdCardTemplateEnum } from "interfaces";
import { IDCardTemplate_Horizontal, IDCardTemplate_Vertical } from "contents";

function StudentIdCardTab() {
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const {
    optionObjects: {
      gradeOptionsObject,
      sectionOptionsObject,
      streamOptionsObject,
    },
  } = useContext(OptionContext);
  const cardTemplate =
    profileDetails?.preference?.student_id_card?.template ||
    StudentIdCardTemplateEnum.VERTICAL;
  const cardBGColor =
    profileDetails?.preference?.student_id_card?.primary_color || "#019031";
  const cardBorderColor =
    profileDetails?.preference?.student_id_card?.border_color || "#F3B63A";
  const currentGrade =
    gradeOptionsObject[profileDetails?.entity?.current_grade_details?.grade_id]
      ?.name;
  const currentStream =
    streamOptionsObject[
      profileDetails?.entity?.current_grade_details?.stream_id
    ]?.name;
  const currentSection =
    sectionOptionsObject[
      profileDetails?.entity?.current_grade_details?.section_id
    ]?.name;
  const validityDate = "01/02/2024"; // FIXME: update expiry date;
  return cardTemplate === StudentIdCardTemplateEnum.HORIZONTAL ? (
    <IDCardTemplate_Horizontal
      border_color={cardBorderColor}
      background_color={cardBGColor}
      name={profileDetails?.name}
      grade={currentGrade}
      section={currentSection}
      stream={currentStream}
      roll_no={profileDetails?.entity?.current_grade_details?.roll_no}
      blood_group={profileDetails?.entity?.blood_group}
      address={profileDetails?.entity?.temporary_address}
      validity_date={validityDate}
      student_id={profileDetails?.entity_id}
      photo={profileDetails?.image}
      emergency_contact={
        profileDetails?.entity?.emergency_contact_person_contact_no
      }
    />
  ) : (
    <IDCardTemplate_Vertical
      border_color={cardBorderColor}
      background_color={cardBGColor}
      name={profileDetails?.name}
      grade={currentGrade}
      section={currentSection}
      stream={currentStream}
      roll_no={profileDetails?.entity?.current_grade_details?.roll_no}
      blood_group={profileDetails?.entity?.blood_group}
      address={profileDetails?.entity?.temporary_address}
      validity_date={validityDate}
      student_id={profileDetails?.entity_id}
      photo={profileDetails?.image}
      emergency_contact={
        profileDetails?.entity?.emergency_contact_person_contact_no
      }
    />
  );
}

export default StudentIdCardTab;
