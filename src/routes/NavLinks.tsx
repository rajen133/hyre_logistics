import { IconTypeEnum, NavLinkInterface } from "interfaces";
import { PageLinks } from "./index";
import { getIconHelper } from "utils";

export const NavLinks: NavLinkInterface[] = [
  {
    icon: getIconHelper(IconTypeEnum?.DASHBOARD),
    name: "Dashboard",
    path: "/",
    id: "menu-dashboard",
  },
  {
    icon: getIconHelper(IconTypeEnum?.STUDENT),
    name: "Students",
    id: "menu-students",
    children: [
      {
        path: PageLinks?.student?.createStudent,
        name: "Add",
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
        name: "Add",
        id: "staff-Add",
      },
      {
        path: PageLinks?.staff?.viewStaff,
        name: "List",
        id: "staff-list",
      },
      {
        path: PageLinks?.staff?.teachingDetails,
        name: "Teaching Details",
        id: "staff-teaching-details",
      },
      {
        path: PageLinks?.staff?.assignRole,
        name: "Assign User Role",
        id: "staff-assign-user-role",
      },
      {
        path: PageLinks?.staff?.importData,
        name: "Import",
        id: "student-import",
      },
    ],
  },
  {
    icon: getIconHelper(IconTypeEnum?.ASSIGNMENT),
    name: "Assignments",
    id: "menu-assignments",
    children: [
      {
        path: PageLinks?.assignments?.createAssignment,
        name: "Add",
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
    icon: getIconHelper(IconTypeEnum?.QUESTION),
    name: "Question",
    id: "submenu-question",
    children: [
      {
        path: PageLinks?.question?.create,
        name: "Add",
        id: "question-Add",
      },
      {
        path: PageLinks?.question?.list,
        name: "List",
        id: "question-list",
      },
      // {
      //   path: PageLinks?.question?.generateQuestion,
      //   name: "Generate",
      //   id: "question-generate",
      // },
    ],
  },
  {
    icon: getIconHelper(IconTypeEnum?.EXAM),
    name: "Examination",
    id: "menu-examination",
    children: [
      {
        name: "Exam",
        id: "submenu-exam",
        path: PageLinks?.exam?.listExam,
      },
      {
        name: "Grade wise Exam",
        id: "submenu-grade-exam",
        path: PageLinks?.gradeExam?.listGradeExam,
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
    icon: getIconHelper(IconTypeEnum?.RESULT),
    name: "Result",
    id: "submenu-result",
    children: [
      {
        path: PageLinks?.result?.create,
        name: "Grade wise Marks",
        id: "grade-wise-marks",
      },
      {
        path: PageLinks?.result?.marksheet,
        name: "Grade-Sheet",
        id: "submenu-grade-sheet",
      },
      {
        path: PageLinks?.result?.publish,
        name: "Publish",
        id: "submenu-publish",
      },
    ],
  },
  {
    icon: getIconHelper(IconTypeEnum?.LIBRARY),
    name: "Library",
    id: "menu-library",
    children: [
      {
        name: "Book",
        id: "submenu-list-book",
        path: PageLinks?.book?.list,
      },
      {
        name: "Import Book",
        id: "submenu-list-import",
        path: PageLinks?.book?.import,
      },
      {
        name: "Room",
        id: "submenu-library-room",
        path: PageLinks?.room?.list,
      },
      {
        name: "Rack",
        id: "submenu-library-rack",
        path: PageLinks?.rack?.list,
      },
      {
        name: "Setting",
        id: "submenu-library",
        path: PageLinks?.library?.settings,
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
    name: "Notification",
    id: "menu-notification",
    children: [
      {
        name: "Notice",
        id: "submenu-notice",
        path: PageLinks?.notice?.list,
      },
      {
        name: "SMS",
        id: "submenu-sms",
        path: PageLinks?.sms?.list,
      },
    ],
  },

  {
    icon: getIconHelper(IconTypeEnum?.SETTING),
    name: "Setup",
    id: "menu-setup",
    children: [
      {
        name: "Level",
        id: "submenu-level",
        path: PageLinks?.gradeLevel?.list,
      },
      {
        name: "Stream",
        id: "submenu-stream",
        path: PageLinks?.stream?.list,
      },
      {
        name: "Grade",
        id: "submenu-grade",
        path: PageLinks?.grade?.viewGrade,
      },
      {
        name: "Section",
        id: "submenu-section",
        path: PageLinks?.section?.viewSection,
      },
      {
        name: "House",
        id: "submenu-house",
        path: PageLinks?.house?.viewHouse,
      },
      {
        name: "Subject",
        id: "submenu-subject",
        path: PageLinks?.subject?.viewSubject,
      },
      {
        name: "Year",
        id: "submenu-year",
        path: PageLinks?.year?.viewYear,
      },
      {
        name: "Bank",
        id: "submenu-bank",
        path: PageLinks?.bank?.listBank,
      },
      {
        name: "Exam Type",
        id: "submenu-exam-type",
        path: PageLinks?.examTypes?.listExamTypes,
      },
      {
        name: "Question Category",
        id: "submenu-question",
        path: PageLinks?.questionCategory?.list,
      },
    ],
  },
  {
    icon: getIconHelper(IconTypeEnum?.CONFIGURATION),
    name: "Platform Setting",
    id: "menu-platform-setting",
    children: [
      {
        name: "User Level",
        id: "submenu-user-level",
        path: PageLinks?.userLevel?.list,
      },
      {
        name: "Permissions",
        id: "submenu-assign-permission",
        path: PageLinks?.userLevel?.assignPermission,
      },
    ],
  },
  {
    icon: getIconHelper(IconTypeEnum.SETTING),
    name: "Preference",
    path: PageLinks?.profile?.preference,
    id: "preference",
  },
];
export const TopNavLinks: NavLinkInterface[] = [
  {
    icon: getIconHelper(IconTypeEnum.USER),
    name: "My Profile",
    path: PageLinks?.profile?.profileDetails,
    id: "profile",
  },
  {
    icon: getIconHelper(IconTypeEnum.PASSWORD),
    name: "Change Password",
    path: PageLinks?.profile?.changePassword,
    id: "change-password",
  },
];

export default NavLinks;
