import React from 'react';
import { Route } from 'react-router-dom';
import { ParamsStringEnum } from 'interfaces';

import {
  EditGradeExamPage,
  GradeExamPage,
  GradeExamDetailsPage,
} from './pages';
import { DataContextProvider } from './context';

function Index() {
  return (
    <Route path="/examinations/grade-exam" Component={DataContextProvider}>
      <Route path={'create'} element={<EditGradeExamPage />} />
      <Route
        path={`edit/:${ParamsStringEnum.ID}`}
        element={<EditGradeExamPage />}
      />{' '}
      <Route
        path={`details/:${ParamsStringEnum.ID}`}
        element={<GradeExamDetailsPage />}
      />
      <Route path={''} element={<GradeExamPage />} />
    </Route>
  );
}

export default Index;
