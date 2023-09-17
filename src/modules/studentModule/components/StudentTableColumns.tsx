import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';

import { StudentInterface, TableColumnInterface } from 'interfaces';
import { MyMoreOptionButton, UserTableProfile } from 'components';
import { OptionContext } from 'context';
import { PageLinks } from 'routes';

function StudentTableColumns(): TableColumnInterface<StudentInterface>[] {
  const navigate = useNavigate();
  const {
    optionObjects: {
      houseOptionsObject,
      sectionOptionsObject,
      gradeOptionsObject,
    },
  } = useContext(OptionContext);
  return [
    {
      title: '#',
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    {
      title: 'Name',
      render(renderData) {
        return (
          <UserTableProfile
            details={{
              firstName: renderData?.first_name,
              middleName: renderData?.middle_name,
              lastName: renderData?.last_name,
              profile: renderData?.image,
            }}
          />
        );
      },
    },
    {
      title: 'Class',
      render(renderData) {
        return <>{gradeOptionsObject[renderData?.grade_id]?.name || '-'}</>;
      },
    },
    {
      title: 'Section',
      render(renderData) {
        return <>{sectionOptionsObject[renderData?.section_id]?.name || '-'}</>;
      },
    },
    {
      title: 'House',
      render(renderData) {
        return <>{houseOptionsObject[renderData?.house_id]?.name || '-'}</>;
      },
    },
    {
      title: 'Roll No.',
      render(renderData) {
        return <>{renderData?.roll_no}</>;
      },
    },
    {
      title: 'Emergency Contact No.',
      render(renderData) {
        return <>{renderData?.emergency_contact_person_contact_no}</>;
      },
    },

    {
      title: 'Action',
      render(renderData) {
        return (
          <MyMoreOptionButton
            options={[
              {
                name: 'View Profile',
                handler() {
                  navigate(
                    PageLinks.student.viewStudentDetails(renderData?.id),
                  );
                },
              },
              {
                name: 'Edit',
                handler() {
                  navigate(PageLinks.student.editStudent(renderData?.id));
                },
              },
            ]}
          />
        );
      },
    },
  ];
}

export default StudentTableColumns;
