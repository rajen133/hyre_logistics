import { IconTypeEnum, NavLinkInterface } from "interfaces";
import { PageLinks } from "./index";
import { getIconHelper } from "utils";

const NavLinks: NavLinkInterface[] = [
  {
    icon: getIconHelper(IconTypeEnum?.DASHBOARD),
    name: "Dashboard",
    path: "/",
    id: "menu-dashboard",
  },
  {
    icon: getIconHelper(IconTypeEnum?.ASSIGNMENT),
    name: "Assignments",
    id: "menu-assignments",
    children: [
      {
        path: PageLinks?.assignments?.createAssignment,
        name: "Create",
        id: "assignment-create",
      },
      {
        path: PageLinks?.assignments?.listAssignment,
        name: "List",
        id: "assignment-list",
      },
    ],
  },
  {
    icon: getIconHelper(IconTypeEnum?.STUDENT),
    name: "Students",
    id: "menu-students",
    children: [
      {
        path: PageLinks?.student?.createStudent,
        name: "Create",
        id: "student-create",
      },
      {
        path: PageLinks?.student?.viewStudent,
        name: "List",
        id: "student-list",
      },
      {
        path: PageLinks?.student?.importData,
        name: "Import",
        id: "student-import",
      },
    ],
  },
  {
    icon: getIconHelper(IconTypeEnum?.STAFF),
    name: "Staffs",
    id: "menu-staffs",
    children: [
      {
        path: PageLinks?.staff?.createStaff,
        name: "Create",
        id: "staff-create",
      },
      {
        path: PageLinks?.staff?.viewStaff,
        name: "List",
        id: "staff-list",
      },
      {
        path: PageLinks?.staff?.importData,
        name: "Import",
        id: "student-import",
      },
    ],
  },
  {
    icon: getIconHelper(IconTypeEnum?.ATTENDANCE),
    name: "Attendance",
    id: "menu-attendance",
    children: [
      {
        name: "Student",
        id: "submenu-student-attendance",
        path: PageLinks?.studentAttendance?.list,
      },
    ],
  },
  {
    icon: getIconHelper(IconTypeEnum?.CALENDER),
    name: "Calendar",
    id: "menu-calendar",
    children: [
      {
        name: "Event",
        id: "submenu-event",
        path: PageLinks?.event?.list,
      },
    ],
  },
  {
    icon: getIconHelper(IconTypeEnum?.NOTIFICATION),
    name: "Notice",
    id: "menu-notice",
    path: PageLinks?.notice?.list,
  },
  {
    icon: getIconHelper(IconTypeEnum?.EXAM),
    name: "Examination",
    id: "menu-examination",
    children: [
      {
        name: "Exam",
        id: "submenu-exam",
        children: [
          {
            path: PageLinks?.exam?.createExam,
            name: "Create",
            id: "exam-create",
          },
          {
            path: PageLinks?.exam?.listExam,
            name: "List",
            id: "exam-list",
          },
        ],
      },
      {
        name: "Grade wise Exam",
        id: "submenu-grade-exam",
        children: [
          {
            path: PageLinks?.gradeExam?.createGradeExam,
            name: "Create",
            id: "grade-exam-create",
          },
          {
            path: PageLinks?.gradeExam?.listGradeExam,
            name: "List",
            id: "grade-exam-list",
          },
        ],
      },
      {
        name: "Exam Schedule",
        path: PageLinks?.gradeExam?.examSchedule,
        id: "submenu-schedule",
        children: [],
      },
    ],
  },
  {
    icon: getIconHelper(IconTypeEnum?.QUESTION),
    name: "Question",
    id: "submenu-question",
    children: [
      {
        path: PageLinks?.question?.create,
        name: "Create",
        id: "question-create",
      },
      {
        path: PageLinks?.question?.list,
        name: "List",
        id: "question-list",
      },
      {
        path: PageLinks?.question?.generateQuestion,
        name: "Generate",
        id: "question-generate",
      },
    ],
  },
  {
    icon: getIconHelper(IconTypeEnum?.RESULT),
    name: "Result",
    id: "submenu-result",
    children: [
      {
        path: PageLinks?.result?.create,
        name: "Grade wise Marks",
        id: "result-create",
      },
    ],
  },
  {
    icon: getIconHelper(IconTypeEnum?.SETTING),
    name: "Setup",
    id: "menu-setup",
    children: [
      {
        name: "Grade",
        id: "submenu-grade",
        // children: [
        //   {
        //     path: PageLinks?.grade?.createGrade,
        //     name: 'Create',
        //     id: 'grade-create',
        //   },
        //   {
        path: PageLinks?.grade?.viewGrade,
        // name: 'List',
        // id: 'grade-list',
        //   },
        // ],
      },
      {
        name: "Section",
        id: "submenu-section",
        // // children: [
        // //   {
        //     path: PageLinks?.section?.createSection,
        //   name: 'Create',
        //   id: 'section-create',
        // },
        // {
        path: PageLinks?.section?.viewSection,
        //     name: 'List',
        //     id: 'section-list',
        //   },
        // ],
      },
      {
        name: "House",
        id: "submenu-house",
        // children: [
        //   {
        //     name: 'Create',
        //     path: PageLinks?.house?.createHouse,
        //     id: 'house-create',
        //   },
        //   {
        //     name: 'List',
        path: PageLinks?.house?.viewHouse,
        //     id: 'house-list',
        //   },
        // ],
      },
      {
        name: "Subject",
        id: "submenu-subject",
        // children: [
        //   {
        //     path: PageLinks?.subject?.createSubject,
        //     name: 'Create',
        //     id: 'subject-create',
        //   },
        //   {
        path: PageLinks?.subject?.viewSubject,
        //     name: 'List',
        //     id: 'subject-list',
        //   },
        // ],
      },
      {
        name: "Year",
        id: "submenu-year",
        // children: [
        //   {
        //     path: PageLinks?.year?.createYear,
        //     name: 'Create',
        //     id: 'year-create',
        //   },
        //   {
        path: PageLinks?.year?.viewYear,
        //     name: 'List',
        //     id: 'year-list',
        //   },
        // ],
      },
      {
        name: "Bank",
        id: "submenu-bank",
        // children: [
        //   {
        //     path: PageLinks?.bank?.createBank,
        //     name: 'Create',
        //     id: 'bank-create',
        //   },
        //   {
        path: PageLinks?.bank?.listBank,
        //     name: 'List',
        //     id: 'bank-list',
        //   },
        // ],
      },
      {
        name: "Exam Type",
        id: "submenu-exam-type",
        // children: [
        //   {
        //     path: PageLinks?.examTypes?.createExamTypes,
        //     name: 'Create',
        //     id: 'exam-type-create',
        //   },
        //   {
        path: PageLinks?.examTypes?.listExamTypes,
        //     name: 'List',
        //     id: 'exam-type-list',
        //   },
        // ],
      },
      {
        name: "Question Category",
        id: "submenu-question",
        // children: [
        //   {
        //     path: PageLinks?.questionCategory?.create,
        //     name: 'Create',
        //     id: 'question-category-create',
        //   },
        //   {
        path: PageLinks?.questionCategory?.list,
        //     name: 'List',
        //     id: 'question-category-list',
        //   },
        // ],
      },
    ],
  },
];

export default NavLinks;
