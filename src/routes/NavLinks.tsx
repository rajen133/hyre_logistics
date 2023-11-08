import { IconTypeEnum, NavLinkInterface } from "interfaces";
import { PageLinks } from "./index";
import { getIconHelper } from "utils";

const NavLinks: NavLinkInterface[] = [
  {
    icon: getIconHelper(IconTypeEnum?.DASHBOARD),
    name: "Dashboard",
    path: "/",
  },
  {
    icon: getIconHelper(IconTypeEnum?.ASSIGNMENT),
    name: "Assignments",
    children: [
      {
        path: PageLinks?.assignments?.createAssignment,
        name: "Create",
      },
      {
        path: PageLinks?.assignments?.listAssignment,
        name: "List",
      },
    ],
  },
  {
    icon: getIconHelper(IconTypeEnum?.STUDENT),
    name: "Students",
    children: [
      {
        path: PageLinks?.student?.createStudent,
        name: "Create",
      },
      {
        path: PageLinks?.student?.viewStudent,
        name: "List",
      },
    ],
  },
  {
    icon: getIconHelper(IconTypeEnum?.STAFF),
    name: "Staffs",
    children: [
      {
        path: PageLinks?.staff?.createStaff,
        name: "Create",
      },
      {
        path: PageLinks?.staff?.viewStaff,
        name: "List",
      },
    ],
  },
  {
    icon: getIconHelper(IconTypeEnum?.EXAM),
    name: "Examination",
    children: [
      {
        name: "Exam Type",
        children: [
          {
            path: PageLinks?.examTypes?.createExamTypes,
            name: "Create",
          },
          {
            path: PageLinks?.examTypes?.listExamTypes,
            name: "List",
          },
        ],
      },
      {
        name: "Exam",
        children: [
          {
            path: PageLinks?.exam?.createExam,
            name: "Create",
          },
          {
            path: PageLinks?.exam?.listExam,
            name: "List",
          },
        ],
      },
      {
        name: "Grade Exam",
        children: [
          {
            path: PageLinks?.gradeExam?.createGradeExam,
            name: "Create",
          },
          {
            path: PageLinks?.gradeExam?.listGradeExam,
            name: "List",
          },
        ],
      },
    ],
  },
  {
    icon: getIconHelper(IconTypeEnum?.SETTING),
    name: "Setup",
    children: [
      {
        name: "Grade",
        children: [
          {
            path: PageLinks?.grade?.createGrade,
            name: "Create",
          },
          {
            path: PageLinks?.grade?.viewGrade,
            name: "List",
          },
        ],
      },
      {
        name: "Section",
        children: [
          {
            path: PageLinks?.section?.createSection,
            name: "Create",
          },
          {
            path: PageLinks?.section?.viewSection,
            name: "List",
          },
        ],
      },
      {
        name: "House",
        children: [
          {
            name: "Create",
            path: PageLinks?.house?.createHouse,
          },
          {
            name: "List",
            path: PageLinks?.house?.viewHouse,
          },
        ],
      },
      {
        name: "Subject",
        children: [
          {
            path: PageLinks?.subject?.createSubject,
            name: "Create",
          },
          {
            path: PageLinks?.subject?.viewSubject,
            name: "List",
          },
        ],
      },
      {
        name: "Year",
        children: [
          {
            path: PageLinks?.year?.createYear,
            name: "Create",
          },
          {
            path: PageLinks?.year?.viewYear,
            name: "List",
          },
        ],
      },
      {
        name: "Bank",
        children: [
          {
            path: PageLinks?.bank?.createBank,
            name: "Create",
          },
          {
            path: PageLinks?.bank?.listBank,
            name: "List",
          },
        ],
      },
    ],
  },
];

export default NavLinks;
