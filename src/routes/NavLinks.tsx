import { IconTypeEnum, NavLinkInterface, PermissionEnum } from "interfaces";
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
        slug: PermissionEnum.STUDENT_CREATE,
        id: "student-create",
      },
      {
        path: PageLinks?.student?.viewStudent,
        name: "List",
        slug: PermissionEnum.STUDENT_VIEW,
        id: "student-list",
      },
      {
        path: PageLinks?.student?.assignRoll,
        name: "Assign Roll Number",
        slug: PermissionEnum.STUDENT_UPDATE,
        id: "student-assign-roll",
      },
      {
        path: PageLinks?.student?.importData,
        name: "Import",
        slug: PermissionEnum.STUDENT_IMPORT,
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
        slug: PermissionEnum.STAFF_CREATE,
        id: "staff-Add",
      },
      {
        path: PageLinks?.staff?.viewStaff,
        name: "List",
        slug: PermissionEnum.STAFF_VIEW,
        id: "staff-list",
      },
      {
        path: PageLinks?.staff?.teachingDetails,
        name: "Teaching Details",
        slug: PermissionEnum.STAFF_TEACHING_DETAILS,
        id: "staff-teaching-details",
      },
      {
        path: PageLinks?.staff?.assignRole,
        name: "Assign User Role",
        slug: PermissionEnum.STAFF_USER_ROLE,
        id: "staff-assign-user-role",
      },
      {
        path: PageLinks?.staff?.importData,
        name: "Import",
        slug: PermissionEnum.STAFF_IMPORT,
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
        slug: PermissionEnum.ASSIGNMENT_CREATE,
        id: "assignment-create",
      },
      {
        path: PageLinks?.assignments?.listAssignment,
        name: "List",
        slug: PermissionEnum.ASSIGNMENT_VIEW,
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
        slug: PermissionEnum.ATTENDANCE_UPDATE,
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
        slug: PermissionEnum.QUESTION_CREATE,
      },
      {
        path: PageLinks?.question?.list,
        name: "List",
        id: "question-list",
        slug: PermissionEnum.QUESTION_VIEW,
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
        slug: PermissionEnum.EXAMINATION_VIEW,
      },
      {
        name: "Grade wise Exam",
        id: "submenu-grade-exam",
        slug: PermissionEnum.GRADE_WISE_EXAM_VIEW,
        path: PageLinks?.gradeExam?.listGradeExam,
      },
      {
        name: "Exam Schedule",
        path: PageLinks?.gradeExam?.examSchedule,
        id: "submenu-schedule",
        slug: PermissionEnum.GRADE_WISE_EXAM_EXAM_SCHEDULE,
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
        slug: PermissionEnum.RESULT_GRADE_WISE_MARKS,
      },
      {
        path: PageLinks?.result?.marksheet,
        name: "Grade-Sheet",
        id: "submenu-grade-sheet",
        slug: PermissionEnum.MARKSHEET_GRADE_WISE_MARKS,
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
        slug: PermissionEnum.BOOK_VIEW,
        id: "submenu-list-book",
        path: PageLinks?.book?.list,
      },
      {
        name: "Issue Return Book",
        slug: PermissionEnum.BOOK_VIEW,
        id: "submenu-issue-reserve",
        path: PageLinks?.book?.issueReturn,
      },
      {
        name: "Import Book",
        slug: PermissionEnum.BOOK_IMPORT,
        id: "submenu-list-import",
        path: PageLinks?.book?.import,
      },
      {
        name: "Room",
        slug: PermissionEnum.ROOM_VIEW,
        id: "submenu-library-room",
        path: PageLinks?.room?.list,
      },
      {
        name: "Rack",
        slug: PermissionEnum.RACK_VIEW,
        id: "submenu-library-rack",
        path: PageLinks?.rack?.list,
      },
      {
        name: "Setting",
        slug: PermissionEnum.LIBRARY_SETTING,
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
        slug: PermissionEnum.EVENT_VIEW,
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
        slug: PermissionEnum.NOTICE_VIEW,
        path: PageLinks?.notice?.list,
      },
      {
        name: "SMS",
        id: "submenu-sms",
        slug: PermissionEnum.SMS_VIEW,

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
        slug: PermissionEnum.LEVEL_VIEW,
        path: PageLinks?.gradeLevel?.list,
      },
      {
        name: "Stream",
        id: "submenu-stream",
        slug: PermissionEnum.STREAM_VIEW,

        path: PageLinks?.stream?.list,
      },
      {
        name: "Grade",
        id: "submenu-grade",
        slug: PermissionEnum.GRADE_VIEW,

        path: PageLinks?.grade?.viewGrade,
      },
      {
        name: "Section",
        id: "submenu-section",
        slug: PermissionEnum.SECTION_VIEW,

        path: PageLinks?.section?.viewSection,
      },
      {
        name: "House",
        id: "submenu-house",
        slug: PermissionEnum.HOUSE_VIEW,

        path: PageLinks?.house?.viewHouse,
      },
      {
        name: "Subject",
        id: "submenu-subject",
        slug: PermissionEnum.SUBJECT_VIEW,
        path: PageLinks?.subject?.viewSubject,
      },
      {
        name: "Year",
        id: "submenu-year",
        slug: PermissionEnum.YEAR_VIEW,
        path: PageLinks?.year?.viewYear,
      },
      {
        name: "Bank",
        id: "submenu-bank",
        slug: PermissionEnum.BANK_VIEW,
        path: PageLinks?.bank?.listBank,
      },
      {
        name: "Exam Type",
        id: "submenu-exam-type",
        slug: PermissionEnum.EXAM_TYPE_VIEW,
        path: PageLinks?.examTypes?.listExamTypes,
      },
      {
        name: "Question Category",
        id: "submenu-question",
        slug: PermissionEnum.QUESTION_CATEGORY_VIEW,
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
        isAdminOnly: true,
        path: PageLinks?.userLevel?.list,
      },
      {
        name: "Permissions",
        isAdminOnly: true,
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
