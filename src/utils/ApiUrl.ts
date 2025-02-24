export default {
  auth: {
    get_currentUser: "/admin/api/v1/current-user",
    get_users: "/admin/api/v1/users",

    get_sms_package: "/admin/api/v1/sms/package",
    get_preference: "/admin/api/v1/user/preferences",
    post_preference: "/admin/api/v1/user/preferences",
    post_userDetails: (item_id: string) =>
      `/admin/api/v1/user/${item_id}/details`,
    post_purchase_sms: "/admin/api/v1/tenants/additional-purchase",
    post_login: "/admin/api/v1/login",
    post_changePassword: "/admin/api/v1/password/change",
  },
  utils: {
    get_district: "/admin/api/v1/districts",
    get_localLevel: "/admin/api/v1/local-levels",
    get_province: "/admin/api/v1/provinces",
  },
  forgotPassword: {
    post_search: "/admin/api/v1/forgot-password/search/user",
    post_validate_send_otp: "/admin/api/v1/forgot-password/validate-user",
    post_validate_otp: "/admin/api/v1/forgot-password/validate-otp",
    post_reset_password: "/admin/api/v1/forgot-password/reset",
  },
  file: {
    post_uploadFile: "/file/api/v1/upload",
    post_deleteFile: "/file/api/v1/delete",
    get_storageStatus: "/file/api/v1/get-available-space",
  },
  count: {
    get_staffCount: "/record/api/v1/staff/count/other",
    get_teacherCount: "/record/api/v1/staff/count/teacher",
    get_studentCount: "/record/api/v1/students/count",
    get_schoolCount: "/admin/api/v1/schools/count",
  },
  grade: {
    get_grades: "setting/api/v1/grades",
    get_gradeDetails: (gradeID: string) => `setting/api/v1/grades/${gradeID}`,
    get_subjectsByGradeAndYear: (gradeID: string, yearID: string) =>
      `setting/api/v1/grades/${gradeID}/subjects/${yearID}`,
    post_addGrade: "/setting/api/v1/grades",
    post_setGradePriority: "/setting/api/v1/grades/priority",
    post_assign_subjects: "/setting/api/v1/grades/assign-subjects",
    post_assignSections: "/setting/api/v1/grades/assign-sections",
    put_editGrade: (gradeID: string) => `/setting/api/v1/grades/${gradeID}`,
    delete_grade: (gradeID: string) => `/setting/api/v1/grades/${gradeID}`,
  },
  section: {
    get_sections: "/setting/api/v1/sections",
    post_setSectionPriority: "/setting/api/v1/sections/priority",
    get_sectionDetails: (sectionID: string) =>
      `/setting/api/v1/sections/${sectionID}`,
    post_addSection: "/setting/api/v1/sections",
    put_editSection: (sectionID: string) =>
      `/setting/api/v1/sections/${sectionID}`,
    post_assignGrades: "/setting/api/v1/grades/assign-sections",
    delete_section: (sectionID: string) =>
      `/setting/api/v1/sections/${sectionID}`,
  },
  house: {
    get_houses: "/setting/api/v1/houses",
    post_addHouse: "/setting/api/v1/houses",
    post_setHousePriority: "/setting/api/v1/houses/priority",
    get_houseDetails: (houseID: string) => `setting/api/v1/houses/${houseID}`,
    put_editHouseDetails: (houseID: string) =>
      `setting/api/v1/houses/${houseID}`,
    delete_house: (houseID: string) => `setting/api/v1/houses/${houseID}`,
  },
  examType: {
    get_examTypes: "/exam/api/v1/exam-types",
    post_addExamTypes: "/exam/api/v1/exam-types",
    get_examTypesDetails: (itemID: string) =>
      `/exam/api/v1/exam-types/${itemID}`,
    put_editExamTypesDetails: (itemID: string) =>
      `/exam/api/v1/exam-types/${itemID}`,
    delete_examTypes: (itemID: string) => `/exam/api/v1/exam-types/${itemID}`,
  },
  gradeExam: {
    get_gradeExam: "/exam/api/v1/grade-exams",
    post_addGradeExam: "/exam/api/v1/grade-exams",
    get_gradeExamDetails: (itemID: string) =>
      `/exam/api/v1/grade-exams/${itemID}`,
    put_editGradeExamDetails: (itemID: string) =>
      `/exam/api/v1/grade-exams/${itemID}`,
    delete_gradeExam: (itemID: string) => `/exam/api/v1/grade-exams/${itemID}`,
  },
  exam: {
    get_exam: "/exam/api/v1/exams",
    post_addExam: "/exam/api/v1/exams",
    post_setExamPriority: "/exam/api/v1/exams/priority",
    get_examDetails: (itemID: string) => `/exam/api/v1/exams/${itemID}`,
    put_editExamDetails: (itemID: string) => `/exam/api/v1/exams/${itemID}`,
    delete_exam: (itemID: string) => `/exam/api/v1/exams/${itemID}`,
  },
  questionCategory: {
    get_lists: "/exam/api/v1/question-categories",
    post_add: "/exam/api/v1/question-categories",
    get_details: (itemID: string) =>
      `/exam/api/v1/question-categories/${itemID}`,
    put_edit: (itemID: string) => `/exam/api/v1/question-categories/${itemID}`,
    delete: (itemID: string) => `/exam/api/v1/question-categories/${itemID}`,
  },
  rulePolicy: {
    get_lists: "/payroll/api/v1/rule-policies",
    post_add: "/payroll/api/v1/rule-policies",
    get_details: (itemID: string) => `/payroll/api/v1/rule-policies/${itemID}`,
    put_edit: (itemID: string) => `/payroll/api/v1/rule-policies/${itemID}`,
    delete: (itemID: string) => `/payroll/api/v1/rule-policies/${itemID}`,
  },
  question: {
    get_lists: "/exam/api/v1/questions",
    post_add: "/exam/api/v1/questions",
    post_generate: "/exam/api/v1/questions/generate",
    get_details: (itemID: string) => `/exam/api/v1/questions/${itemID}`,
    put_edit: (itemID: string) => `/exam/api/v1/questions/${itemID}`,
    delete: (itemID: string) => `/exam/api/v1/questions/${itemID}`,
  },
  events: {
    get_lists: "/calendar/api/v1/events",
    post_add: "/calendar/api/v1/events",
    get_details: (itemID: string) => `/calendar/api/v1/events/${itemID}`,
    put_edit: (itemID: string) => `/calendar/api/v1/events/${itemID}`,
    delete: (itemID: string) => `/calendar/api/v1/events/${itemID}`,
    get_lists_dashboard: "/calendar/api/v1/events/dashboard",
  },
  tenant: {
    get_lists: "/admin/api/v1/tenants",
    post_add: "/admin/api/v1/tenants",
    get_details: (itemID: string) => `/admin/api/v1/tenants/${itemID}`,
    put_edit: (itemID: string) => `/admin/api/v1/tenants/${itemID}`,
    delete: (itemID: string) => `/admin/api/v1/tenants/${itemID}`,
  },
  school: {
    get_lists: "/admin/api/v1/schools",
    post_add: "/admin/api/v1/schools",
    get_details: (itemID: string) => `/admin/api/v1/schools/${itemID}`,
    put_edit: (itemID: string) => `/admin/api/v1/schools/${itemID}`,
    delete: (itemID: string) => `/admin/api/v1/schools/${itemID}`,
  },
  studentAttendance: {
    get_lists: "/attendance/api/v1/student-attendances",
    get_ledger: "/attendance/api/v1/student-attendances/ledger",
    post_add: "/attendance/api/v1/student-attendances",
    dashboard: "/attendance/api/v1/student-attendances/dashboard",
  },
  studentLeaveRequest: {
    get_lists: "/attendance/api/v1/student-leave-request",
    post_leave_request: "/attendance/api/v1/student-leave-request",
    get_details: (id: string) =>
      `/attendance/api/v1/student-leave-request/${id}`,
    post_approve_decline: (id: string) =>
      `/attendance/api/v1/student-leave-request/${id}/approve-decline`,
    delete_leaveRequest: (id: string) =>
      `/attendance/api/v1/student-leave-request/${id}`,
  },
  staffLeaveRequest: {
    get_lists: "/payroll/api/v1/leaves",
    get_details: (id: string) => `/payroll/api/v1/leaves/${id}`,
    post_leave_request: "/payroll/api/v1/leaves",
    put_approveDeclineRequest: (id: string) =>
      `/payroll/api/v1/leaves/${id}/approve`,
    delete_leaveRequest: (id: string) => `/payroll/api/v1/leaves/${id}`,
  },
  suggestionFeedback: {
    get_lists: "/record/api/v1/suggestion-feedbacks",
    post_create: "/record/api/v1/suggestion-feedbacks",
    get_details: (id: string) => `/record/api/v1/suggestion-feedbacks/${id}`,
    put_edit: (id: string) => `/record/api/v1/suggestion-feedbacks/${id}`,
    delete: (id: string) => `/record/api/v1/suggestion-feedbacks/${id}`,
  },
  result: {
    get_list: "/exam/api/v1/results",
    post_reportCard: "/exam/api/v1/results/report-card",
    post_add: "/exam/api/v1/results",
    post_publish: "/exam/api/v1/results/publish",
    post_import: `/exam/api/v1/results/import`,
  },
  subject: {
    get_subjects: "/setting/api/v1/subjects",
    get_subjectDetails: (subjectID: string) =>
      `/setting/api/v1/subjects/${subjectID}`,
    post_addSubject: "/setting/api/v1/subjects",
    post_setPriority: "/setting/api/v1/subjects/priority",
    put_editSubject: (subjectID: string) =>
      `/setting/api/v1/subjects/${subjectID}`,
    delete_subject: (subjectID: string) =>
      `/setting/api/v1/subjects/${subjectID}`,
  },
  year: {
    get_years: "/setting/api/v1/years",
    get_fiscalYears: "/admin/api/v1/years",
    get_setActiveYears: (itemID: string) =>
      `/setting/api/v1/years/${itemID}/set-active`,
    post_addYear: "/setting/api/v1/years",
    get_yearDetails: (yearID: string) => `/setting/api/v1/years/${yearID}`,
    put_editYear: (yearID: string) => `/setting/api/v1/years/${yearID}`,
    delete_year: (yearID: string) => `/setting/api/v1/years/${yearID}`,
  },
  assignment: {
    get_assignments: `/assignment/api/v1/assignments`,
    get_student_assignments: `/assignment/api/v1/student-assignments`,
    get_details: (id: string) => `/assignment/api/v1/assignments/${id}`,
    post_add: "/assignment/api/v1/assignments",
    post_check: (id: string) =>
      `/assignment/api/v1/student-assignments/${id}/check`,
    post_submit_assignment: (id: string) =>
      `/assignment/api/v1/student-assignments/${id}/submit`,
    put_edit: (id: string) => `/assignment/api/v1/assignments/${id}`,
    delete_assignment: (id: string) => `/assignment/api/v1/assignments/${id}`,
  },
  student: {
    get_students: `/record/api/v1/students`,
    get_studentDetails: (sID: string) => `/record/api/v1/students/${sID}`,
    get_assignOptionalSubject: `/record/api/v1/students/optional-subjects`,
    post_addStudent: `/record/api/v1/students`,
    post_assignRollNumber: `/record/api/v1/students/class-records`,
    post_assignOptionalSubject: `/record/api/v1/students/optional-subjects`,
    post_importStudent: `/record/api/v1/students/import`,
    post_createUser: `/admin/api/v1/students/create-user`,
    put_uploadProfileImage: `/record/api/v1/students/update-image`,
    put_editStudent: (sID: string) => `/record/api/v1/students/${sID}`,
    delete_student: (sID: string) => `/record/api/v1/students/${sID}`,
  },
  staff: {
    get_staffs: `/record/api/v1/staff`,
    get_staffDetails: (id: string) => `/record/api/v1/staff/${id}`,
    get_teachingDetails: (year_id: string) =>
      `/record/api/v1/staff/teaching-details/${year_id}`,
    post_teachingDetails: `/record/api/v1/staff/teaching-details`,
    post_addStaff: `/record/api/v1/staff`,
    post_importStaff: `/record/api/v1/staff/import`,
    delete_staff: (id: string) => `/record/api/v1/staff/${id}`,
    put_editStaff: (id: string) => `/record/api/v1/staff/${id}`,
    put_uploadProfileImage: `/record/api/v1/staff/update-image`,
  },
  information: {
    get_information: "/setting/api/v1/information/",
  },
  bank: {
    get_banks: "/setting/api/v1/banks",
    post_addBank: "/setting/api/v1/banks",
    delete_bank: (bankID: string) => `/setting/api/v1/banks/${bankID}`,
    get_bankDetails: (bankID: string) => `/setting/api/v1/banks/${bankID}`,
    put_editBank: (bankID: string) => `/setting/api/v1/banks/${bankID}`,
  },
  notices: {
    get_dashboard_list: "/notice/api/v1/notices/dashboard",
    get_lists: "/notice/api/v1/notices",
    post_add: "/notice/api/v1/notices",
    post_notice_seen: (notice_id: string) =>
      `/notice/api/v1/notices/${notice_id}/seen`,
    get_details: (itemID: string) => `/notice/api/v1/notices/${itemID}`,
    put_edit: (itemID: string) => `/notice/api/v1/notices/${itemID}`,
    delete: (itemID: string) => `/notice/api/v1/notices/${itemID}`,
  },
  notification: {
    get_lists: "/notice/api/v1/notifications",
    get_myNotifications: "/notice/api/v1/notifications/my-notification",
    post_add: "/notice/api/v1/notifications",
    post_seenNotification: (id: string) =>
      `/notice/api/v1/notifications/${id}/seen`,
    get_details: (itemID: string) => `/notice/api/v1/notifications/${itemID}`,
    delete: (itemID: string) => `/notice/api/v1/notifications/${itemID}`,
  },
  customAttribute: {
    get_lists: "/record/api/v1/custom-attributes",
    get_customAttributeLists: "/record/api/v1/custom-attributes/list",
    post_add: "/record/api/v1/custom-attributes",
  },
  librarySettings: {
    get_setting: "/library/api/v1/setting",
    post_setting: "/library/api/v1/setting",
  },
  book: {
    get_lists: "/library/api/v1/books",
    get_bookSearch: "/library/api/v1/books/search",
    get_myBookList: (user_id: string) =>
      `/library/api/v1/books/${user_id}/my-list`,
    get_bookReport: "/library/api/v1/books/issue-return/report",
    post_add: "/library/api/v1/books",
    get_details: (itemID: string) => `/library/api/v1/books/${itemID}`,
    post_importBook: `/library/api/v1/books/import`,
    post_checkoutBook: `/library/api/v1/books/issue-return`,
    put_edit: (itemID: string) => `/library/api/v1/books/${itemID}`,
    put_recycleBook: (book_id: string) =>
      `/library/api/v1/books/${book_id}/condition`,
    put_addQuantity: (itemID: string) =>
      `/library/api/v1/books/${itemID}/add-quantity`,
    delete: (itemID: string) => `/library/api/v1/books/${itemID}`,
  },
  rack: {
    get_lists: "/library/api/v1/racks",
    post_add: "/library/api/v1/racks",
    get_details: (itemID: string) => `/library/api/v1/racks/${itemID}`,
    put_edit: (itemID: string) => `/library/api/v1/racks/${itemID}`,
    delete: (itemID: string) => `/library/api/v1/racks/${itemID}`,
  },
  level: {
    get_lists: "/setting/api/v1/levels",
    post_add: "/setting/api/v1/levels",
    post_setPriority: "/setting/api/v1/levels/priority",
    get_details: (itemID: string) => `/setting/api/v1/levels/${itemID}`,
    put_edit: (itemID: string) => `/setting/api/v1/levels/${itemID}`,
    delete: (itemID: string) => `/setting/api/v1/levels/${itemID}`,
  },
  stream: {
    get_lists: "/setting/api/v1/streams",
    post_add: "/setting/api/v1/streams",
    post_setPriority: "/setting/api/v1/streams/priority",
    get_details: (itemID: string) => `/setting/api/v1/streams/${itemID}`,
    put_edit: (itemID: string) => `/setting/api/v1/streams/${itemID}`,
    delete: (itemID: string) => `/setting/api/v1/streams/${itemID}`,
  },
  room: {
    get_lists: "/library/api/v1/rooms",
    post_add: "/library/api/v1/rooms",
    get_details: (itemID: string) => `/library/api/v1/rooms/${itemID}`,
    put_edit: (itemID: string) => `/library/api/v1/rooms/${itemID}`,
    delete: (itemID: string) => `/library/api/v1/rooms/${itemID}`,
  },
  userLevel: {
    get_lists: "/access-control/api/v1/user-levels",
    post_add: "/access-control/api/v1/user-levels",
    post_assignUserLevelBulk: "/access-control/api/v1/user-levels/assign/bulk",
    post_setPriority: "/access-control/api/v1/user-levels/priority",
    post_assign: "/access-control/api/v1/user-levels/assign",
    get_details: (itemID: string) =>
      `/access-control/api/v1/user-levels/${itemID}`,
    put_edit: (itemID: string) =>
      `/access-control/api/v1/user-levels/${itemID}`,
    delete: (itemID: string) => `/access-control/api/v1/user-levels/${itemID}`,
  },
  assignPermission: {
    get_permissions: "/access-control/api/v1/business-permissions",
    get_details: `/access-control/api/v1/user-levels/assign-business-permission`,
    post_setPermission: `/access-control/api/v1/user-levels/assign-business-permissions`,
  },
  sms: {
    get_lists: "/notice/api/v1/sms",
    post_add: "/notice/api/v1/sms",
    get_details: (itemID: string) => `/notice/api/v1/sms/${itemID}`,
    put_edit: (itemID: string) => `/notice/api/v1/sms/${itemID}`,
    delete: (itemID: string) => `/notice/api/v1/sms/${itemID}`,
  },
  fee_category: {
    get_lists: "/billing/api/v1/fee-categories",
    post_add: "/billing/api/v1/fee-categories",
    get_details: (itemID: string) => `/billing/api/v1/fee-categories/${itemID}`,
    put_edit: (itemID: string) => `/billing/api/v1/fee-categories/${itemID}`,
    delete: (itemID: string) => `/billing/api/v1/fee-categories/${itemID}`,
  },
  grade_fee: {
    get_lists: "/billing/api/v1/grade-wise-fees",
    post_add: "/billing/api/v1/grade-wise-fees",
    get_details: (itemID: string) =>
      `/billing/api/v1/grade-wise-fees/${itemID}`,
    put_edit: (itemID: string) => `/billing/api/v1/grade-wise-fees/${itemID}`,
    delete: (itemID: string) => `/billing/api/v1/grade-wise-fees/${itemID}`,
  },
  student_fee: {
    get_addFee: (studentId: string) =>
      `/billing/api/v1/students/${studentId}/fees`,
    post_addFee: (studentId: string) =>
      `/billing/api/v1/students/${studentId}/fees`,
  },
  billSetting: {
    get_lists: "/billing/api/v1/setting",
    post_add: "/billing/api/v1/setting",
    get_details: (item_id: string) => `/billing/api/v1/setting/${item_id}`,
    put_edit: (item_id: string) => `/billing/api/v1/setting/${item_id}`,
    delete: (item_id: string) => `/billing/api/v1/setting/${item_id}`,
  },
  income: {
    get_predict: "/billing/api/v1/income/predict",
  },
  grade_invoice: {
    get_lists: "/billing/api/v1/invoices",
    post_generate: "/billing/api/v1/invoices",
    post_print: "/billing/api/v1/invoices/print",
    delete: (itemID: string) => `/billing/api/v1/invoices/${itemID}`,
  },
  salary_topics: {
    get_lists: "/payroll/api/v1/salary-topics",
    get_details: (item_id: string) =>
      `/payroll/api/v1/salary-topics/${item_id}`,
    post_add: "/payroll/api/v1/salary-topics",
    put_edit: (itemID: string) => `/payroll/api/v1/salary-topics/${itemID}`,
    delete: (itemID: string) => `/payroll/api/v1/salary-topics/${itemID}`,
  },
  basic_salary: {
    get_lists: "/payroll/api/v1/basic-salaries",
    post_add: "/payroll/api/v1/basic-salaries",
    get_details: (item_id: string) =>
      `/payroll/api/v1/basic-salaries/${item_id}`,
    put_edit: (itemID: string) => `/payroll/api/v1/basic-salaries/${itemID}`,
    delete: (itemID: string) => `/payroll/api/v1/basic-salaries/${itemID}`,
  },
  payslip: {
    get_lists: "/payroll/api/v1/payslips",
    post_generate: "/payroll/api/v1/payslips",
  },
  tax_rule: {
    get_lists: "/admin/api/v1/tax-rules",
  },
  payment: {
    get_list: "/billing/api/v1/payments",
    getReports: "/billing/api/v1/payments/reports",
    post_take_payment: "/billing/api/v1/payments",
    post_instantPayment: "/billing/api/v1/payments/instant",
  },
  student_discount: {
    get_lists: "/billing/api/v1/student-discount",
    post_add: "/billing/api/v1/student-discount/bulk",
    put_edit: (itemID: string) => `/billing/api/v1/student-discount/${itemID}`,
    delete: (itemID: string) => `/billing/api/v1/student-discount/${itemID}`,
  },
  deposits: {
    get_lists: "/billing/api/v1/deposits",
    post_add: "/billing/api/v1/deposits",
    get_details: (item_id: string) => `/billing/api/v1/deposits/${item_id}`,
    put_edit: (item_id: string) => `/billing/api/v1/deposits/${item_id}`,
    delete: (item_id: string) => `/billing/api/v1/deposits/${item_id}`,
  },
  routine: {
    get_lists: "/record/api/v1/class-routines",
    post_add: "/record/api/v1/class-routines",
    get_details: (item_id: string) =>
      `/record/api/v1/class-routines/${item_id}`,
    put_edit: (item_id: string) => `/record/api/v1/class-routines/${item_id}`,
    delete: (item_id: string) => `/record/api/v1/class-routines/${item_id}`,
  },
  staff_insurance: {
    get_lists: "/payroll/api/v1/insurances",
    post_add: "/payroll/api/v1/insurances",
    get_details: (item_id: string) => `/payroll/api/v1/insurances/${item_id}`,
    put_edit: (itemID: string) => `/payroll/api/v1/insurances/${itemID}`,
    delete: (itemID: string) => `/payroll/api/v1/insurances/${itemID}`,
  },
  staff_loan: {
    get_lists: "/payroll/api/v1/loans",
    post_add: "/payroll/api/v1/loans",
    get_details: (item_id: string) => `/payroll/api/v1/loans/${item_id}`,
    put_edit: (itemID: string) => `/payroll/api/v1/loans/${itemID}`,
    delete: (itemID: string) => `/payroll/api/v1/loans/${itemID}`,
  },
  staff_salary: {
    get_lists: "/payroll/api/v1/salaries",
    post_add: "/payroll/api/v1/salaries",
    get_details: (item_id: string) => `/payroll/api/v1/salaries/${item_id}`,
    put_edit: (itemID: string) => `/payroll/api/v1/salaries/${itemID}`,
    delete: (itemID: string) => `/payroll/api/v1/salaries/${itemID}`,
  },
  notes: {
    get_lists: "/library/api/v1/notes",
    post_add: "/library/api/v1/notes",
    get_details: (item_id: string) => `/library/api/v1/notes/${item_id}`,
    put_edit: (item_id: string) => `/library/api/v1/notes/${item_id}`,
    post_assign: (item_id: string) => `/library/api/v1/notes/${item_id}/assign`,
    delete: (item_id: string) => `/library/api/v1/notes/${item_id}`,
  },
  inventoryVendor: {
    get_lists: "/inventory/api/v1/vendors",
    post_add: "/inventory/api/v1/vendors",
    get_details: (item_id: string) => `/inventory/api/v1/vendors/${item_id}`,
    put_edit: (item_id: string) => `/inventory/api/v1/vendors/${item_id}`,
    delete: (item_id: string) => `/inventory/api/v1/vendors/${item_id}`,
  },
  inventoryRequest: {
    get_lists: "/inventory/api/v1/product-requests",
    get_myLists: "/inventory/api/v1/product-requests/my-requests",
    post_add: "/inventory/api/v1/product-requests",
    get_details: (item_id: string) =>
      `/inventory/api/v1/product-requests/${item_id}`,
    put_approve: (item_id: string) =>
      `/inventory/api/v1/product-requests/${item_id}/approve`,
    put_decline: (item_id: string) =>
      `/inventory/api/v1/product-requests/${item_id}/decline`,
    put_edit: (item_id: string) =>
      `/inventory/api/v1/product-requests/${item_id}`,
    delete: (item_id: string) =>
      `/inventory/api/v1/product-requests/${item_id}`,
  },
  inventoryProducts: {
    get_lists: "/inventory/api/v1/products",
    get_inOutStatement: "/inventory/api/v1/products/report",
    post_add: "/inventory/api/v1/products",
    get_details: (item_id: string) => `/inventory/api/v1/products/${item_id}`,
    put_edit: (item_id: string) => `/inventory/api/v1/products/${item_id}`,
    delete: (item_id: string) => `/inventory/api/v1/products/${item_id}`,
  },
  expenses: {
    get_lists: "/payroll/api/v1/expenses",
    post_add: "/payroll/api/v1/expenses",
    get_details: (item_id: string) => `/payroll/api/v1/expenses/${item_id}`,
    put_edit: (item_id: string) => `/payroll/api/v1/expenses/${item_id}`,
    delete: (item_id: string) => `/payroll/api/v1/expenses/${item_id}`,
  },
  inventoryPurchaseOrder: {
    get_lists: "/inventory/api/v1/purchase-orders",
    post_add: "/inventory/api/v1/purchase-orders",
    put_approve: (item_id: string) =>
      `/inventory/api/v1/purchase-orders/${item_id}/approve`,
    put_decline: (item_id: string) =>
      `/inventory/api/v1/purchase-orders/${item_id}/decline`,
    put_receive: (item_id: string) =>
      `/inventory/api/v1/purchase-orders/${item_id}/receive`,
    get_details: (item_id: string) =>
      `/inventory/api/v1/purchase-orders/${item_id}`,
    put_edit: (item_id: string) =>
      `/inventory/api/v1/purchase-orders/${item_id}`,
    delete: (item_id: string) => `/inventory/api/v1/purchase-orders/${item_id}`,
  },
  forum: {
    get_lists: "/forum/api/v1/queries",
    get_details: (forum_id: string) => `/forum/api/v1/queries/${forum_id}`,
    post_add: "/forum/api/v1/queries",
    put_edit: (forum_id: string) => `/forum/api/v1/queries/${forum_id}`,
    put_addComment: (forum_id: string) =>
      `/forum/api/v1/queries/${forum_id}/comment`,
    put_editComment: (forum_id: string, comment_id: string) =>
      `/forum/api/v1/queries/${forum_id}/comment/${comment_id}`,
    put_addReply: (forum_id: string, comment_id: string) =>
      `/forum/api/v1/queries/${forum_id}/${comment_id}/reply`,
    put_editReply: (forum_id: string, comment_id: string, reply_id: string) =>
      `/forum/api/v1/queries/${forum_id}/${comment_id}/reply/${reply_id}`,
    put_vote: (forum_id: string) => `/forum/api/v1/queries/${forum_id}/vote`,
    put_vote_comment: (forum_id: string, comment_id: string) =>
      `/forum/api/v1/queries/${forum_id}/${comment_id}/vote`,
    delete: (item_id: string) => `/forum/api/v1/queries/${item_id}`,
    delete_comment: (forum_id: string, comment_id: string) =>
      `/forum/api/v1/queries/${forum_id}/comment/${comment_id}`,
    delete_reply: (forum_id: string, comment_id: string, reply_id: string) =>
      `/forum/api/v1/queries/${forum_id}/${comment_id}/reply/${reply_id}`,
  },
};
