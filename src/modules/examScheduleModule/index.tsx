import React from 'react';
import { Route } from 'react-router-dom';

import { ExamSchedulePage } from './pages';
import { DataContextProvider } from './context';

function Index() {
  return (
    <Route path="/examinations/schedule" Component={DataContextProvider}>
      <Route path={''} element={<ExamSchedulePage />} />
    </Route>
  );
}

export default Index;
