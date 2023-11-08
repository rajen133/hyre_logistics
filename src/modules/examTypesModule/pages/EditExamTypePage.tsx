import React, { useContext, useEffect } from 'react';

import { Form, Formik } from 'formik';
import { PageTemplate } from 'templates';
import {
  FormSubmitButtonsComponent,
  FormWrapperComponent,
  MyTextField,
} from 'components';
import { ParamsStringEnum, ExamTypesInterface } from 'interfaces';
import { AppContext } from 'context';

import { ExamTypeFormikValue } from '../helpers';
import { DataContext } from '../context';
import { useNavigate, useParams } from 'react-router-dom';
import { PageLinks } from 'routes';

function EditExamTypePage() {
  const params = useParams<ParamsStringEnum>();
  const navigate = useNavigate();
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);
  const {
    details,
    handlers: { editDetailsHandler, getDetailsHandler },
  } = useContext(DataContext);

  const editID = params.id;

  useEffect(() => {
    (async () => {
      setLoadingState(true);
      await Promise.all([editID && getDetailsHandler(editID)]);
      setLoadingState(false);
    })();
  }, [editID]);

  const submitHandler = async (values, actions) => {
    editDetailsHandler(values, actions, {
      onSuccess(payload?: ExamTypesInterface): any {
        navigate(PageLinks.examTypes.listExamTypes);
      },
    });
  };
  return (
    <PageTemplate
      title={editID ? 'Edit Exam Type' : 'Create Exam Type'}
      breadcrumb={[
        {
          name: 'Exam Type',
        },
        {
          name: editID ? 'Edit' : 'Create',
        },
      ]}
    >
      <Formik
        enableReinitialize
        initialValues={ExamTypeFormikValue.initialValues(editID && details)}
        validationSchema={ExamTypeFormikValue.validationSchema}
        onSubmit={submitHandler}
      >
        {({ isSubmitting }) => {
          return (
            <Form className={'flex flex-col col-6 gap-5'}>
              <FormWrapperComponent>
                <div className={'grid grid-cols-2 gap-5'}>
                  <MyTextField
                    isRequired
                    label={'Name'}
                    name={'name'}
                    placeholder={'eg: Terminal Examination'}
                  />
                </div>
              </FormWrapperComponent>
              <FormSubmitButtonsComponent
                submitButton={{
                  isLoading: isSubmitting,
                }}
                isEdit={editID ? true : false}
              />
            </Form>
          );
        }}
      </Formik>
    </PageTemplate>
  );
}

export default EditExamTypePage;
