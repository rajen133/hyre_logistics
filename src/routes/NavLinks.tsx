import {
  BusinessPermissionEnum,
  IconTypeEnum,
  NavLinkInterface,
  RoleTypeEnum,
} from "interfaces";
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
    icon: getIconHelper(IconTypeEnum?.SCHOOL),
    name: "Schools",
    path: PageLinks?.schools?.list,
    id: "menu-school",
    only_for: RoleTypeEnum.LOCAL_LEVEL,
  },
  {
    icon: getIconHelper(IconTypeEnum?.STUDENT),
    name: "Students",
    path: PageLinks?.student?.viewStudent,
    id: "menu-student",
    only_for: RoleTypeEnum.LOCAL_LEVEL,
  },
  {
    icon: getIconHelper(IconTypeEnum?.STAFF),
    name: "Staffs",
    path: PageLinks?.staff?.viewStaff,
    id: "menu-staff",
    only_for: RoleTypeEnum.LOCAL_LEVEL,
  },
  {
    icon: getIconHelper(IconTypeEnum?.STUDENT),
    name: "Student",
    id: "menu-students",
    children: [
      {
        path: PageLinks?.student?.createStudent,
        name: "Add",
        business_permission_slug: BusinessPermissionEnum.STUDENT_CREATE,
        id: "student-create",
      },
      {
        path: PageLinks?.student?.viewStudent,
        name: "List",
        business_permission_slug: BusinessPermissionEnum.STUDENT_VIEW,
        id: "student-list",
      },
      {
        path: PageLinks?.student?.assignRoll,
        name: "Assign Roll Number",
        business_permission_slug: BusinessPermissionEnum.STUDENT_UPDATE,
        id: "student-assign-roll",
      },
      {
        path: PageLinks?.student?.assignOptionalSubject,
        name: "Assign Optional Subject",
        business_permission_slug: BusinessPermissionEnum.STUDENT_UPDATE,
        id: "student-assign-optional-subject",
      },
      {
        path: PageLinks?.student?.importData,
        name: "Import",
        business_permission_slug: BusinessPermissionEnum.STUDENT_IMPORT,
        id: "student-import",
      },
    ],
  },
  {
    icon: getIconHelper(IconTypeEnum?.STAFF),
    name: "Staff",
    id: "menu-staffs",
    children: [
      {
        path: PageLinks?.staff?.createStaff,
        name: "Add",
        business_permission_slug: BusinessPermissionEnum.STAFF_CREATE,
        id: "staff-Add",
      },
      {
        path: PageLinks?.staff?.viewStaff,
        name: "List",
        business_permission_slug: BusinessPermissionEnum.STAFF_VIEW,
        id: "staff-list",
      },
      {
        path: PageLinks?.staff?.teachingDetails,
        name: "Teaching Details",
        business_permission_slug: BusinessPermissionEnum.STAFF_TEACHING_DETAILS,
        id: "staff-teaching-details",
      },
      {
        path: PageLinks?.staff?.assignRole,
        name: "Assign User Role",
        business_permission_slug: BusinessPermissionEnum.STAFF_USER_ROLE,
        id: "staff-assign-user-role",
      },
      {
        path: PageLinks?.staff?.importData,
        name: "Import",
        business_permission_slug: BusinessPermissionEnum.STAFF_IMPORT,
        id: "student-import",
      },
    ],
  },
  {
    icon: getIconHelper(IconTypeEnum?.ASSIGNMENT),
    name: "Assignment",
    id: "menu-student-assignments",
    path: PageLinks?.assignments?.listAssignment,
    only_for: RoleTypeEnum.STUDENT,
  },
  {
    name: "Grade Routine",
    id: "menu-grade-routine",
    icon: getIconHelper(IconTypeEnum?.ROUTINE),
    path: PageLinks?.routine?.grade_routine,
    only_for: RoleTypeEnum.STUDENT,
  },

  {
    icon: getIconHelper(IconTypeEnum?.ROUTINE),
    name: "Routine",
    id: "menu-routine",
    children: [
      {
        name: "My",
        id: "menu-my-routine",
        only_for: [
          RoleTypeEnum.STAFF,
          RoleTypeEnum.OTHER_STAFF,
          RoleTypeEnum.TEACHER,
        ],
        path: PageLinks?.routine?.my_routine,
      },
      {
        name: "Teacher Routine",
        id: "menu-teacher-routine",
        path: PageLinks?.routine?.staff_routine,
        business_permission_slug: BusinessPermissionEnum.CLASS_ROUTINE_VIEW,
      },
      {
        name: "Grade Routine",
        id: "menu-grade-routine",
        path: PageLinks?.routine?.grade_routine,
        business_permission_slug: BusinessPermissionEnum.CLASS_ROUTINE_VIEW,
      },
    ],
  },
  {
    icon: getIconHelper(IconTypeEnum?.ATTENDANCE),
    name: "Attendance",
    id: "menu-attendance",
    only_for: [RoleTypeEnum.STUDENT],
    path: PageLinks?.studentAttendance?.details,
  },
  {
    icon: getIconHelper(IconTypeEnum?.ASSIGNMENT),
    name: "Assignment",
    id: "menu-student-assignments",
    path: PageLinks?.assignments?.listAssignment,
    business_permission_slug: BusinessPermissionEnum.ASSIGNMENT_VIEW,
  },
  {
    icon: getIconHelper(IconTypeEnum?.ATTENDANCE),
    name: "Attendance",
    id: "menu-attendance",
    children: [
      {
        name: "Student",
        business_permission_slug: BusinessPermissionEnum.ATTENDANCE_UPDATE,
        id: "submenu-student-attendance",
        path: PageLinks?.studentAttendance?.list,
      },
    ],
  },
  {
    icon: getIconHelper(IconTypeEnum?.LEAVE),
    name: "Leave Request",
    id: "menu-leave-request",
    path: PageLinks?.studentLeaveRequest?.list,
    only_for: RoleTypeEnum.STUDENT,
  },
  {
    icon: getIconHelper(IconTypeEnum?.LEAVE),
    name: "Leave Request",
    id: "menu-leave-request-admin",
    children: [
      {
        path: PageLinks?.studentLeaveRequest?.list,
        name: "Student",
        business_permission_slug: BusinessPermissionEnum.LEAVE_REQUEST_VIEW,
      },
      {
        path: PageLinks?.staffLeaveRequest?.list,
        name: "Staff",
        also_for: [
          RoleTypeEnum.TEACHER,
          RoleTypeEnum.STAFF,
          RoleTypeEnum.OTHER_STAFF,
        ],
        business_permission_slug:
          BusinessPermissionEnum.STAFF_LEAVE_REQUEST_VIEW,
      },
    ],
  },
  {
    icon: getIconHelper(IconTypeEnum?.QUESTION),
    name: "Question",
    id: "submenu-question",
    business_permission_slug: BusinessPermissionEnum.QUESTION_VIEW,
    path: PageLinks?.question?.list,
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
        business_permission_slug: BusinessPermissionEnum.EXAMINATION_VIEW,
      },
      {
        name: "Grade wise Exam",
        id: "submenu-grade-exam",
        business_permission_slug: BusinessPermissionEnum.GRADE_WISE_EXAM_VIEW,
        path: PageLinks?.gradeExam?.listGradeExam,
      },
      {
        name: "Exam Schedule",
        path: PageLinks?.gradeExam?.examSchedule,
        id: "submenu-schedule",
        business_permission_slug:
          BusinessPermissionEnum.GRADE_WISE_EXAM_EXAM_SCHEDULE,
      },
    ],
  },
  {
    icon: getIconHelper(IconTypeEnum?.RESULT),
    path: PageLinks?.result?.marksheet,
    name: "Grade-Sheet",
    id: "submenu-grade-sheet",
    only_for: RoleTypeEnum.STUDENT,
  },
  {
    icon: getIconHelper(IconTypeEnum?.RESULT),
    name: "Result",
    id: "submenu-result",
    children: [
      {
        path: PageLinks?.result?.rank,
        name: "Student Rank",
        id: "rank",
        business_permission_slug:
          BusinessPermissionEnum.RESULT_GRADE_WISE_MARKS, //TODO: update permission
      },
      {
        path: PageLinks?.result?.create,
        name: "Grade wise Marks",
        id: "grade-wise-marks",
        business_permission_slug:
          BusinessPermissionEnum.RESULT_GRADE_WISE_MARKS,
      },
      {
        path: PageLinks?.result?.marksheet,
        name: "Grade-Sheet",
        id: "submenu-grade-sheet",
        business_permission_slug:
          BusinessPermissionEnum.MARKSHEET_GRADE_WISE_MARKS,
      },
      {
        path: PageLinks?.result?.ledger,
        name: "Ledger",
        id: "submenu-ledger",
        business_permission_slug:
          BusinessPermissionEnum.MARKSHEET_GRADE_WISE_MARKS,
      },
      {
        path: PageLinks?.result?.publish,
        name: "Publish",
        id: "submenu-publish", // TODO: add slug
        business_permission_slug:
          BusinessPermissionEnum.RESULT_GRADE_WISE_MARKS,
      },
      {
        path: PageLinks?.result?.import,
        name: "Import",
        id: "submenu-import", // TODO: add slug
        business_permission_slug:
          BusinessPermissionEnum.MARKSHEET_GRADE_WISE_MARKS,
      },
    ],
  },
  {
    icon: getIconHelper(IconTypeEnum?.REPORT),
    name: "Report",
    id: "submenu-report",
    children: [
      {
        path: PageLinks?.reports?.dailyAggregateAttendance,
        name: "Daily Aggregate Attendance",
        id: "report-daily-aggregate",
        business_permission_slug: BusinessPermissionEnum.ATTENDANCE_REPORT_VIEW,
      },
      {
        path: PageLinks?.reports?.attendanceLedger,
        name: "Attendance Ledger",
        id: "attendance-ledger",
        business_permission_slug: BusinessPermissionEnum.ATTENDANCE_LEDGER_VIEW,
      },
      {
        path: PageLinks?.income?.predict,
        name: "Revenue Analysis",
        id: "revenue-analysis",
        business_permission_slug:
          BusinessPermissionEnum.DAILY_PAYMENT_REPORT_VIEW, //TODO: update permission
      },
      {
        path: PageLinks?.reports?.dailyPaymentReport,
        name: "Daily Payment",
        id: "payment-report",
        business_permission_slug:
          BusinessPermissionEnum.DAILY_PAYMENT_REPORT_VIEW,
      },
      {
        path: PageLinks?.reports?.paymentReport,
        name: "Payment Report",
        id: "payment-report",
        business_permission_slug: BusinessPermissionEnum.PAYMENT_REPORT_VIEW,
      },
    ],
  },
  {
    name: "Books",
    only_for: [RoleTypeEnum.STUDENT],
    icon: getIconHelper(IconTypeEnum?.LIBRARY),
    id: "my-books",
    path: PageLinks?.book?.myBookLists,
  },
  {
    name: "Notes",
    only_for: [RoleTypeEnum.STUDENT],
    icon: getIconHelper(IconTypeEnum?.NOTE),
    id: "notes",
    path: PageLinks?.notes?.list,
  },
  {
    icon: getIconHelper(IconTypeEnum?.LIBRARY),
    name: "Library",
    id: "menu-library",
    children: [
      {
        name: "eBook",
        business_permission_slug: BusinessPermissionEnum.NOTES_VIEW,
        id: "submenu-notes",
        path: PageLinks?.notes?.list,
      },
      {
        name: "Book",
        business_permission_slug: BusinessPermissionEnum.BOOK_VIEW,
        id: "submenu-list-book",
        path: PageLinks?.book?.list,
      },
      {
        name: "Issue Return Book",
        business_permission_slug: BusinessPermissionEnum.BOOK_ISSUE_RETURN,
        id: "submenu-issue-reserve",
        path: PageLinks?.book?.issueReturn,
      },

      {
        name: "Report",
        business_permission_slug: BusinessPermissionEnum.BOOK_ISSUE_RETURN,
        id: "submenu-list-report",
        path: PageLinks?.book?.report,
      },
      {
        name: "Generate Barcode",
        business_permission_slug: BusinessPermissionEnum.BOOK_VIEW,
        id: "submenu-list-barcode",
        path: PageLinks?.book?.generateBarCode,
      },
      {
        name: "Room",
        business_permission_slug: BusinessPermissionEnum.ROOM_VIEW,
        id: "submenu-library-room",
        path: PageLinks?.room?.list,
      },
      {
        name: "Rack",
        business_permission_slug: BusinessPermissionEnum.RACK_VIEW,
        id: "submenu-library-rack",
        path: PageLinks?.rack?.list,
      },
      {
        name: "Setting",
        business_permission_slug: BusinessPermissionEnum.LIBRARY_SETTING_CREATE,
        id: "submenu-library",
        path: PageLinks?.library?.settings,
      },
      {
        name: "Import",
        business_permission_slug: BusinessPermissionEnum.BOOK_IMPORT,
        id: "submenu-list-import",
        path: PageLinks?.book?.import,
      },
    ],
  },
  {
    icon: getIconHelper(IconTypeEnum?.INVENTORY),
    name: "Inventory",
    id: "menu-inventory",
    children: [
      {
        name: "Product Request",
        also_for: [RoleTypeEnum.STUDENT, RoleTypeEnum.STAFF],
        business_permission_slug: BusinessPermissionEnum.PRODUCT_REQUEST_VIEW,
        id: "submenu-request",
        path: PageLinks?.inventoryProductRequest?.list,
      },

      {
        name: "Purchase Order",
        business_permission_slug: BusinessPermissionEnum.PURCHASE_ORDER_VIEW,
        id: "submenu-order",
        path: PageLinks?.inventoryPurchaseOrder?.list,
      },
      {
        name: "Sales Report",
        business_permission_slug: BusinessPermissionEnum.PRODUCT_REQUEST_VIEW, // TODO: update sales report permission
        id: "submenu-sales-report",
        path: PageLinks?.reports?.inventorySalesReport,
      },
      {
        name: "Inventory Report",
        business_permission_slug: BusinessPermissionEnum.PRODUCT_REQUEST_VIEW, // TODO: update sales report permission
        id: "submenu-inventory-report",
        path: PageLinks?.reports?.inventoryReport,
      },
      {
        name: "Product",
        business_permission_slug: BusinessPermissionEnum.PRODUCT_VIEW,
        id: "submenu-product",
        path: PageLinks?.inventoryProduct?.list,
      },
      {
        name: "Vendor",
        business_permission_slug: BusinessPermissionEnum.VENDOR_VIEW,
        id: "submenu-vendor",
        path: PageLinks?.inventoryVendor?.list,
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
        business_permission_slug: BusinessPermissionEnum.EVENT_VIEW,
        path: PageLinks?.event?.list,
      },
    ],
  },
  {
    name: "Notification",
    id: "my-notification",
    only_for: [
      RoleTypeEnum.STUDENT,
      RoleTypeEnum.TEACHER,
      RoleTypeEnum.OTHER_STAFF,
    ],
    path: PageLinks?.notification?.myNotification,
    icon: getIconHelper(IconTypeEnum?.NOTIFICATION),
  },
  {
    icon: getIconHelper(IconTypeEnum?.BILLING),
    name: "Billing",
    id: "menu-billing",
    children: [
      {
        name: "Grade Fee",
        id: "submenu-grade-fee",
        business_permission_slug: BusinessPermissionEnum.GRADE_WISE_FEE_VIEW,
        path: PageLinks?.gradeFee?.list,
      },
      {
        name: "Student Discount",
        id: "submenu-student-discount",
        business_permission_slug:
          BusinessPermissionEnum.STUDENT_DISCOUNT_CREATE,
        path: PageLinks?.studentDiscount?.list,
      },
      {
        name: "Invoice",
        id: "submenu-invoice",
        also_for: [RoleTypeEnum.STUDENT],
        business_permission_slug: BusinessPermissionEnum.INVOICE_VIEW,
        path: PageLinks?.invoice?.list,
      },
      {
        name: "Payment",
        id: "submenu-payment",
        business_permission_slug: BusinessPermissionEnum.PAYMENT_CREATE,
        path: PageLinks?.invoice?.payment,
      },
      {
        name: "Deposit",
        id: "submenu-deposit",
        business_permission_slug: BusinessPermissionEnum.PAYMENT_CREATE,
        path: PageLinks?.deposit?.list,
      },
      {
        name: "Payment History",
        id: "submenu-payment-history",
        business_permission_slug: BusinessPermissionEnum.PAYMENT_VIEW,
        path: PageLinks?.invoice?.payment_history,
      },
      {
        name: "Fee Category",
        id: "submenu-fee-category",
        business_permission_slug: BusinessPermissionEnum.FEE_CATEGORY_VIEW,
        path: PageLinks?.feeCategory?.list,
      },
      {
        name: "Setting",
        id: "submenu-fee-setting",
        business_permission_slug: BusinessPermissionEnum.BILL_SETTING_VIEW,
        path: PageLinks?.billSetting?.list,
      },
    ],
  },
  {
    icon: getIconHelper(IconTypeEnum?.FINANCE),
    name: "Finance",
    id: "menu-finance",
    children: [
      {
        name: "Expense Setup",
        id: "submenu-expenses",
        business_permission_slug: BusinessPermissionEnum.PAYMENT_CREATE, // TODO: update permission
        path: PageLinks?.expenses?.list,
      },
    ],
  },
  {
    icon: getIconHelper(IconTypeEnum?.NOTIFICATION),
    name: "Notification",
    id: "menu-notification",
    children: [
      {
        name: "Notification",
        id: "submenu-notification",
        business_permission_slug: BusinessPermissionEnum.NOTIFICATION_VIEW,
        path: PageLinks?.notification?.list,
      },
      {
        name: "Notice",
        id: "submenu-notice",
        business_permission_slug: BusinessPermissionEnum.NOTICE_VIEW,
        path: PageLinks?.notice?.list,
      },
      {
        name: "SMS",
        id: "submenu-sms",
        business_permission_slug: BusinessPermissionEnum.SMS_VIEW,

        path: PageLinks?.sms?.list,
      },
    ],
  },
  {
    icon: getIconHelper(IconTypeEnum?.CARD),
    name: "Card",
    id: "menu-student-card",
    path: PageLinks?.student?.cards,
    only_for: RoleTypeEnum.STUDENT,
  },
  {
    icon: getIconHelper(IconTypeEnum?.SETTING),
    name: "Setup",
    id: "menu-setup",
    children: [
      {
        name: "Level",
        id: "submenu-level",
        business_permission_slug: BusinessPermissionEnum.LEVEL_VIEW,
        path: PageLinks?.gradeLevel?.list,
      },
      {
        name: "Stream",
        id: "submenu-stream",
        business_permission_slug: BusinessPermissionEnum.STREAM_VIEW,

        path: PageLinks?.stream?.list,
      },
      {
        name: "Grade",
        id: "submenu-grade",
        business_permission_slug: BusinessPermissionEnum.GRADE_VIEW,

        path: PageLinks?.grade?.viewGrade,
      },
      {
        name: "Section",
        id: "submenu-section",
        business_permission_slug: BusinessPermissionEnum.SECTION_VIEW,

        path: PageLinks?.section?.viewSection,
      },
      {
        name: "House",
        id: "submenu-house",
        business_permission_slug: BusinessPermissionEnum.HOUSE_VIEW,

        path: PageLinks?.house?.viewHouse,
      },
      {
        name: "Subject",
        id: "submenu-subject",
        business_permission_slug: BusinessPermissionEnum.SUBJECT_VIEW,
        path: PageLinks?.subject?.viewSubject,
      },
      {
        name: "Year",
        id: "submenu-year",
        business_permission_slug: BusinessPermissionEnum.YEAR_VIEW,
        path: PageLinks?.year?.viewYear,
      },
      {
        name: "Exam Type",
        id: "submenu-exam-type",
        business_permission_slug: BusinessPermissionEnum.EXAM_TYPE_VIEW,
        path: PageLinks?.examTypes?.listExamTypes,
      },
      {
        name: "Question Category",
        id: "submenu-question",
        business_permission_slug: BusinessPermissionEnum.QUESTION_CATEGORY_VIEW,
        path: PageLinks?.questionCategory?.list,
      },
    ],
  },
  {
    icon: getIconHelper(IconTypeEnum?.PAYROLL),
    name: "Payroll",
    id: "submenu-payroll",
    children: [
      {
        path: PageLinks?.staff_salary.list,
        name: "Staff Benefits and Payroll",
        id: "staff-benefits-payroll",
        business_permission_slug: [
          BusinessPermissionEnum.STAFF_SALARY_VIEW,
          BusinessPermissionEnum.STAFF_LOAN_VIEW,
          BusinessPermissionEnum.STAFF_INSURANCE_VIEW,
        ],
      },
      {
        path: PageLinks?.taxRule?.list,
        name: "Tax Rule",
        id: "tax-rule",
        business_permission_slug: BusinessPermissionEnum.TAX_RULE_VIEW,
      },
      {
        path: PageLinks?.rulePolicy?.list,
        name: "Rule Policy",
        id: "rule-policy",
        business_permission_slug: BusinessPermissionEnum.RULE_POLICY_VIEW,
      },
      {
        path: PageLinks?.basicSalary?.list,
        name: "Basic Salary",
        id: "basic-salary",
        business_permission_slug: BusinessPermissionEnum.BASIC_SALARY_VIEW,
      },
      {
        path: PageLinks?.salaryTopics?.list,
        name: "Salary Topic",
        id: "salary-topic",
        business_permission_slug: BusinessPermissionEnum.SALARY_TOPIC_VIEW,
      },
      {
        path: PageLinks?.staff_payslip?.list,
        name: "Payslip",
        id: "payslip",
        business_permission_slug: BusinessPermissionEnum.SALARY_TOPIC_VIEW, //TODO: business permission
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
        only_for: RoleTypeEnum.ADMIN,
        path: PageLinks?.userLevel?.list,
      },
      {
        name: "Permissions",
        only_for: RoleTypeEnum.ADMIN,
        id: "submenu-assign-permission",
        path: PageLinks?.userLevel?.assignPermission,
      },
      {
        name: "Student Attribute Management",
        only_for: RoleTypeEnum.ADMIN,
        id: "submenu-student-attribute-management",
        path: PageLinks?.userLevel?.studentAttributeManagement,
      },
    ],
  },
  {
    icon: getIconHelper(IconTypeEnum.FORUM),
    name: "Forum",
    path: PageLinks?.forum?.list,
    only_for: [
      RoleTypeEnum.ADMIN,
      RoleTypeEnum.STUDENT,
      RoleTypeEnum.OTHER_STAFF,
      RoleTypeEnum.STAFF,
      RoleTypeEnum.TEACHER,
    ],
    id: "forum",
  },
  {
    icon: getIconHelper(IconTypeEnum.FEEDBACK_SUGGESTIONS),
    name: "Feedbacks & Suggestions",
    path: PageLinks?.feedbackSuggestion?.list,
    id: "feedbacks",
  },
  {
    icon: getIconHelper(IconTypeEnum.SETTING),
    name: "Preference",
    only_for: [
      RoleTypeEnum.ADMIN,
      RoleTypeEnum.STUDENT,
      RoleTypeEnum.OTHER_STAFF,
      RoleTypeEnum.STAFF,
      RoleTypeEnum.TEACHER,
    ],
    path: PageLinks?.profile?.preference,
    id: "preference",
  },
  {
    icon: getIconHelper(IconTypeEnum.TENANT),
    name: "Tenants",
    only_for: [RoleTypeEnum.SUPER_ADMIN],
    path: PageLinks?.tenant?.list,
    id: "tenants",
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
