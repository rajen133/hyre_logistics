import React from 'react';
import { Route } from 'react-router-dom';
import { ParamsStringEnum } from 'interfaces';

import { EditExamPage, ExamPage } from './pages';
import { DataContextProvider } from './context';
function Index() {
  return (
    <Route path="/examinations/exams" Component={DataContextProvider}>
      <Route path={'create'} element={<EditExamPage />} />
      <Route path={`edit/:${ParamsStringEnum.ID}`} element={<EditExamPage />} />
      <Route path={''} element={<ExamPage />} />
    </Route>
  );
}

export default Index;
