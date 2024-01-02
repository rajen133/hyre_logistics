import React from 'react';
import { Route } from 'react-router-dom';

import { ParamsStringEnum } from 'interfaces';

import { EditNoticePage, NoticePage } from './pages';
import { NoticeContextProvider } from './context';

function Index() {
  return (
    <Route path="/notices" Component={NoticeContextProvider}>
      <Route path={''} element={<NoticePage />} />
      <Route path={'create'} element={<EditNoticePage />} />
      <Route
        path={`edit/:${ParamsStringEnum.ID}`}
        element={<EditNoticePage />}
      />
    </Route>
  );
}

export default Index;
