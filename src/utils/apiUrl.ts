export default {
  auth: {
    get_currentUser: "/admin/api/v1/current-user",
    post_login: "/admin/api/v1/login",
  },
  grade: {
    get_grades: "setting/api/v1/grades",
    get_gradeDetails: "setting/api/v1/grades/",
    post_addGrade: "/setting/api/v1/grades",
    post_assignSections: "/setting/api/v1/grades/assign-sections",
  },
  section: {
    get_sections: "/setting/api/v1/sections",
    get_sectionDetails: "/setting/api/v1/sections/",
    post_addSection: "/setting/api/v1/sections",
    post_assignGrades: "/setting/api/v1/grades/assign-sections",
  },
  house: {
    get_houses: "/setting/api/v1/houses",
    post_addHouse: "/setting/api/v1/houses",
  },
  subject: {
    get_subjects: "/setting/api/v1/subjects",
    post_addSubject: "/setting/api/v1/subjects",
  },
  year: {
    get_years: "/setting/api/v1/years",
    post_addYear: "/setting/api/v1/years",
  },
  yearType: {
    get_yearType: "/setting/api/v1/year-types",
  },
};
