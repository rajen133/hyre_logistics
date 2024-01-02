import React from 'react';
import { Route } from 'react-router-dom';
import { EditExamTypePage, ExamTypePage } from './pages';
import { DataContextProvider } from './context';
import { ParamsStringEnum } from '../../interfaces';
function Index() {
  return (
    <Route path="/examinations/exam-types" Component={DataContextProvider}>
      <Route path={'create'} element={<EditExamTypePage />} />
      <Route
        path={`edit/:${ParamsStringEnum.ID}`}
        element={<EditExamTypePage />}
      />
      <Route path={''} element={<ExamTypePage />} />
    </Route>
  );
}

export default Index;
