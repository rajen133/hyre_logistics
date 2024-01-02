const PageLinks = {
  auth: {
    login: '/auth/login',
  },
  dashboard: '/',
  profile: {
    profileDetails: '/profile',
    changePassword: '/profile/change-password',
  },
  student: {
    viewStudent: '/students',
    importData: '/students/import',
    createStudent: '/students/create',
    editStudent: (id: string) => `/students/edit/${id}`,
    viewStudentDetails: (id: string) => `/students/profile/${id}`,
  },
  staff: {
    viewStaff: '/staff',
    createStaff: '/staff/create',
    importData: '/staff/import',
    viewStaffDetails: (id: string) => `/staff/profile/${id}`,
    editStaffDetails: (id: string) => `/staff/edit/${id}`,
  },
  grade: {
    viewGrade: '/setting/grades',
    createGrade: '/setting/grades/create',
    editGrade: (id: string) => `/setting/grades/edit/${id}`,
    assignSubject: '/setting/grades/assign-subjects',
    assignSection: (id: string) => `/setting/grades/assign-section/${id}`,
  },
  section: {
    viewSection: '/setting/sections',
    createSection: '/setting/sections/create',
    editSection: (id: string) => `/setting/sections/edit/${id}`,
    assignGrade: (id: string) => `/setting/sections/assign-grade/${id}`,
  },
  house: {
    viewHouse: '/setting/houses',
    createHouse: '/setting/houses/create',
    editHouse: (id: string) => `/setting/houses/edit/${id}`,
  },
  subject: {
    viewSubject: '/setting/subjects',
    createSubject: '/setting/subjects/create',
    editSubject: (id: string) => `/setting/subjects/edit/${id}`,
  },
  year: {
    createYear: '/setting/years/create',
    viewYear: '/setting/years',
    editYear: (id: string) => `/setting/years/edit/${id}`,
  },
  bank: {
    listBank: '/setting/banks',
    createBank: '/setting/banks/create',
    editBank: (id: string) => `/setting/banks/edit/${id}`,
  },
  assignments: {
    listAssignment: '/assignments',
    createAssignment: '/assignments/create',
    editAssignment: (id: string) => `/assignments/edit/${id}`,
  },
  examTypes: {
    listExamTypes: '/exam/exam-types',
    createExamTypes: '/exam/exam-types/create',
    editExamTypes: (id: string) => `/exam/exam-types/edit/${id}`,
  },
  exam: {
    listExam: '/exam/exams',
    createExam: '/exam/exams/create',
    editExam: (id: string) => `/exam/exams/edit/${id}`,
  },
  gradeExam: {
    examSchedule: '/exam/schedule',
    listGradeExam: '/exam/grade-exam',
    createGradeExam: '/exam/grade-exam/create',
    editGradeExam: (id: string) => `/exam/grade-exam/edit/${id}`,
    gradeExamDetails: (id: string) => `/exam/grade-exam/details/${id}`,
  },
  questionCategory: {
    list: '/question/category',
    create: '/question/category/create',
    edit: (id: string) => `/question/category/edit/${id}`,
  },
  question: {
    list: '/question',
    generateQuestion: '/question/generate',
    create: '/question/create',
    edit: (id: string) => `/question/edit/${id}`,
  },
  event: {
    list: '/event',
    create: '/event/create',
    edit: (id: string) => `/event/edit/${id}`,
  },
  notice: {
    list: '/notices',
    create: '/notices/create',
    edit: (id: string) => `/notices/edit/${id}`,
  },
  result: {
    list: '/result',
    create: '/result/create',
    edit: (id: string) => `/result/edit/${id}`,
  },
  studentAttendance: {
    list: '/attendance/student',
  },
};

export default PageLinks;
