import { QueryStringEnum } from "interfaces";

const PageLinks = {
  auth: {
    login: "/auth/login",
    forgotPassword: "/auth/forgot-password",
  },
  dashboard: "/",
  profile: {
    profileDetails: "/profile",
    changePassword: "/profile/change-password",
    preference: "/profile/preference",
    preference_student_IdCard: "/profile/preference/student-id-card",
  },
  student: {
    viewStudent: "/students",
    cards: "/students/card",
    admit_card: "/students/card/admit-card",
    importData: "/students/import",
    createStudent: "/students/create",
    editProfile: "/students/edit-profile",
    assignRoll: "/students/assign-roll",
    assignOptionalSubject: "/students/assign-optional-subject",
    editStudent: (id: string) => `/students/edit/${id}`,
    viewStudentDetails: (id: string) => `/students/profile/${id}`,
  },
  staff: {
    viewStaff: "/staff",
    createStaff: "/staff/create",
    importData: "/staff/import",
    teachingDetails: "/staff/teaching-details",
    staffTeachingDetails: "/staff/staff-teaching-details",
    assignRole: "/staff/assign-role",
    viewStaffDetails: (id: string) => `/staff/profile/${id}`,
    assignUserLevel: (id: string) =>
      `/staff/assign/user-level?${QueryStringEnum.STAFF_ID}=${id}`,
    editStaffDetails: (id: string) => `/staff/edit/${id}`,
  },
  routine: {
    grade_routine: "/setup/grades/routine/grades",
    staff_routine: "/setup/grades/routine/staff",
    my_routine: "/setup/grades/routine/my",
    edit: "/setup/grades/routine/edit",
  },
  grade: {
    viewGrade: "/setup/grades",
    createGrade: "/setup/grades/create",
    editGrade: (id: string) => `/setup/grades/edit/${id}`,
    assignSubject: "/setup/grades/assign-subjects",
    replicateSubject: "/setup/grades/replicate-subjects",
    assignSection: (id: string) => `/setup/grades/assign-section/${id}`,
  },
  section: {
    viewSection: "/setup/sections",
    createSection: "/setup/sections/create",
    editSection: (id: string) => `/setup/sections/edit/${id}`,
    assignGrade: (id: string) => `/setup/sections/assign-grade/${id}`,
  },
  house: {
    viewHouse: "/setup/houses",
    createHouse: "/setup/houses/create",
    editHouse: (id: string) => `/setup/houses/edit/${id}`,
  },
  subject: {
    viewSubject: "/setup/subjects",
    createSubject: "/setup/subjects/create",
    editSubject: (id: string) => `/setup/subjects/edit/${id}`,
  },
  year: {
    createYear: "/setup/years/create",
    viewYear: "/setup/years",
    editYear: (id: string) => `/setup/years/edit/${id}`,
  },
  bank: {
    listBank: "/setup/banks",
    createBank: "/setup/banks/create",
    editBank: (id: string) => `/setup/banks/edit/${id}`,
  },
  assignments: {
    listAssignment: "/assignments",
    createAssignment: "/assignments/create",
    editAssignment: (id: string) => `/assignments/edit/${id}`,
    details: (id: string) => `/assignments/details/${id}`,
    submission: (id: string) => `/assignments/details/${id}/submission`,
    myWork: (id: string) => `/assignments/details/${id}/my-work`,
  },
  examTypes: {
    listExamTypes: "/examinations/exam-types",
    createExamTypes: "/examinations/exam-types/create",
    editExamTypes: (id: string) => `/examinations/exam-types/edit/${id}`,
  },
  exam: {
    listExam: "/examinations/exams",
    createExam: "/examinations/exams/create",
    editExam: (id: string) => `/examinations/exams/edit/${id}`,
  },
  gradeExam: {
    examSchedule: "/examinations/schedule",
    listGradeExam: "/examinations/grade-exam",
    createGradeExam: "/examinations/grade-exam/create",
    editGradeExam: (id: string) => `/examinations/grade-exam/edit/${id}`,
  },
  questionCategory: {
    list: "/question/category",
    create: "/question/category/create",
    edit: (id: string) => `/question/category/edit/${id}`,
  },
  tenant: {
    list: "/tenant",
    create: "/tenant/create",
    edit: (id: string) => `/tenant/edit/${id}`,
    details: (id: string) => `/tenant/details/${id}`,
  },
  question: {
    list: "/question",
    generateQuestion: "/question/generate",
    create: "/question/create",
    edit: (id: string) => `/question/edit/${id}`,
  },
  event: {
    list: "/event",
    create: "/event/create",
    edit: (id: number | string) => `/event/edit/${id}`,
  },
  notice: {
    list: "/notification/notices",
    create: "/notification/notices/create",
    edit: (id: string) => `/notification/notices/edit/${id}`,
  },
  feedbackSuggestion: {
    list: "/feedback-suggestions",
    create: "/feedback-suggestions/create",
    edit: (id: string) => `/feedback-suggestions/edit/${id}`,
    details: (id: string) => `/feedback-suggestions/details/${id}`,
  },
  notification: {
    list: "/notification",
    myNotification: "/notification/my-notification",
    create: "/notification/create",
  },
  sms: {
    list: "/notification/sms",
    create: "/notification/sms/create",
    purchase_package: "/notification/sms/purchase",
    edit: (id: string) => `/notification/sms/edit/${id}`,
  },
  result: {
    list: "/result",
    marksheet: "/result/marksheet",
    rank: "/result/rank",
    ledger: "/result/ledger",
    create: "/result/create",
    publish: "/result/publish",
    import: "/result/import",
    edit: (id: string) => `/result/edit/${id}`,
  },
  library: {
    settings: "/library/setting",
  },
  book: {
    list: "/library/book",
    create: "/library/book/create",
    generateBarCode: "/library/book/generate-barcode",
    import: "/library/book/import",
    issueReturn: "/library/book/issue-return",
    myBookLists: `library/my-books`,
    report: `library/book-report`,
    details: (group_name: string) => `/library/book/details/${group_name}`,
    quantity: (id?: string) =>
      `/library/book/quantity${id ? `?${QueryStringEnum.BOOK_ID}=${id}` : ""}`,
    edit: (id: string) => `/library/book/edit/${id}`,
  },
  room: {
    list: "/library/room",
    create: "/library/room/create",
    edit: (id: string) => `/library/room/edit/${id}`,
  },
  rack: {
    list: "/library/rack",
    create: "/library/rack/create",
    edit: (id: string) => `/library/rack/edit/${id}`,
  },
  userLevel: {
    list: "/platform-settings/user-levels",
    create: "/platform-settings/user-levels/create",
    studentAttributeManagement:
      "/platform-settings/student-attribute-management",
    assignPermission: "/platform-settings/user-levels/assign-permission",
    edit: (id: string) => `/platform-settings/user-levels/edit/${id}`,
  },
  gradeLevel: {
    list: "/setup/levels",
    create: "/setup/levels/create",
    edit: (id: string) => `/setup/levels/edit/${id}`,
  },
  stream: {
    list: "/setup/streams",
    create: "/setup/streams/create",
    edit: (id: string) => `/setup/streams/edit/${id}`,
  },
  feeCategory: {
    list: "/billing/fee-category",
    create: "/billing/fee-category/create",
    edit: (id: string) => `/billing/fee-category/edit/${id}`,
  },
  gradeFee: {
    list: "/billing/grade-fee",
    create: "/billing/grade-fee/create",
    edit: (id: string) => `/billing/grade-fee/edit/${id}`,
  },
  income: {
    predict: "/billing/revenue-analysis",
  },
  billSetting: {
    list: "/billing/setting",
    create: "/billing/setting/create",
    edit: (id: string) => `/billing/setting/edit/${id}`,
  },
  deposit: {
    list: "/billing/student-deposit",
    create: "/billing/student-deposit/create",
    edit: (id: string) => `/billing/student-deposit/edit/${id}`,
  },
  studentDiscount: {
    list: "/billing/student-discount",
  },
  invoice: {
    list: "/billing/invoice",
    payment: "/billing/invoice/payment",
    payment_history: "/billing/payment-history",
    generate: "/billing/invoice/generate",
  },
  studentAttendance: {
    list: "/attendance",
    details: "/attendance/student",
  },
  staffLeaveRequest: {
    list: "/leave-request/staff",
    create: "/leave-request/staff/request",
    details: (batchId: string) => `/leave-request/staff/details/${batchId}`,
  },
  studentLeaveRequest: {
    list: "/leave-request/student",
    create: "/leave-request/student/request",
    details: (batchId: string) => `/leave-request/student/details/${batchId}`,
  },
  forum: {
    list: "/forum",
    my_list: "/forum/my",
    create: "/forum/create",
    edit: (id: string) => `/forum/edit/${id}`,
    details: (id: string) => `/forum/details/${id}`,
  },
  notes: {
    list: "/notes",
    create: "/notes/create",
    edit: (id: string) => `/notes/edit/${id}`,
    details: (id: string) => `/notes/details/${id}`,
  },
  schools: {
    list: "/tenant/schools",
    create: "/tenant/schools/create",
    edit: (id: string) => `/tenant/schools/edit/${id}`,
    details: (id: string) => `/tenant/schools/details/${id}`,
  },
  salaryTopics: {
    list: "/payroll/salary-topics",
    create: "/payroll/salary-topics/create",
    edit: (id: string) => `/payroll/salary-topics/edit/${id}`,
  },
  staff_insurance: {
    list: "/payroll/benefits-payroll/insurance",
    create: "/payroll/benefits-payroll/insurance/create",
    edit: (id: string) => `/payroll/benefits-payroll/insurance/edit/${id}`,
  },
  staff_loan: {
    list: "/payroll/benefits-payroll/loan",
    create: "/payroll/benefits-payroll/loan/create",
    edit: (id: string) => `/payroll/benefits-payroll/loan/edit/${id}`,
  },
  staff_payslip: {
    list: "/payroll/payslips",
    generate: `/payroll/payslips/generate`,
  },
  staff_salary: {
    list: "/payroll/benefits-payroll",
    create: "/payroll/benefits-payroll/create",
    edit: (id: string) => `/payroll/benefits-payroll/edit/${id}`,
  },
  basicSalary: {
    list: "/payroll/basic-salary",
    create: "/payroll/basic-salary/create",
    edit: (id: string) => `/payroll/basic-salary/edit/${id}`,
  },
  taxRule: {
    list: "/payroll/tax-rule",
    create: "/payroll/tax-rule/create",
    edit: (id: string) => `/payroll/tax-rule/edit/${id}`,
  },
  rulePolicy: {
    list: "/payroll/rule-policy",
    create: "/payroll/rule-policy/create",
    edit: (id: string) => `/payroll/rule-policy/edit/${id}`,
  },
  inventoryProduct: {
    list: "/inventory",
    create: "/inventory/create",
    edit: (id: string) => `/inventory/edit/${id}`,
  },
  inventoryProductRequest: {
    list: "/inventory/product-request",
    create: "/inventory/product-request/create",
    edit: (id: string) => `/inventory/product-request/edit/${id}`,
    billing: (requestId: string) =>
      `/inventory/product-request/billing/${requestId}`,
    studentFee: (requestId: string) =>
      `/inventory/product-request/student-fee/${requestId}`,
    details: (id: string) => `/inventory/product-request/details/${id}`,
  },
  inventoryVendor: {
    list: "/inventory/vendor",
    create: "/inventory/vendor/create",
    edit: (id: string) => `/inventory/vendor/edit/${id}`,
  },
  expenses: {
    list: "/finance/expenses",
    create: "/finance/expenses/create",
    edit: (id: string) => `/finance/expenses/edit/${id}`,
    details: (id: string) => `/finance/expenses/details/${id}`,
  },
  inventoryPurchaseOrder: {
    list: "/inventory/purchase-order",
    create: "/inventory/purchase-order/create",
    edit: (id: string) => `/inventory/purchase-order/edit/${id}`,
    details: (id: string) => `/inventory/purchase-order/details/${id}`,
    viewLetter: (id: string) => `/inventory/purchase-order/letter/${id}`,
  },
  reports: {
    dailyAggregateAttendance: "/report/daily-aggregate-attendance",
    attendanceLedger: "/report/attendance-ledger",
    dailyPaymentReport: "/report/payment/daily",
    paymentReport: "/report/payment/custom",
    inventorySalesReport: "/inventory/sales-report",
    inventoryReport: "/inventory/inventory-report",
  },
};

export default PageLinks;
