const PageLinks = {
  auth: {
    login: "/auth/login",
  },
  grade: {
    viewGrade: "/setting/grades",
    createGrade: "/setting/grades/create",
    assignSection: (id: string) => `/setting/grades/assign-section/${id}`,
  },
  section: {
    viewSection: "/setting/sections",
    createSection: "/setting/sections/create",
    assignGrade: (id: string) => `/setting/sections/assign-grade/${id}`,
  },
  house: {
    viewHouse: "/setting/houses",
    createHouse: "/setting/houses/create",
  },
  subject: {
    viewSubject: "/setting/subjects",
    createSubject: "/setting/subjects/create",
  },
  year: {
    createYear: "/setting/years/create",
    viewYear: "/setting/years",
  },
};

export default PageLinks;
