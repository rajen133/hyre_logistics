import React, { useContext } from 'react';
import { FieldArray, useFormikContext } from 'formik';
import {
  FormWrapperComponent,
  MyButton,
  MySelectField,
  MyTextAreaInput,
  MyTextField,
} from 'components';
import { InformationEnum, StaffInterface, YearTypeEnum } from 'interfaces';
import { useOptionHook } from 'hooks';
import {
  decodeInformationOptionsHandler,
  decodeSubjectOptionsHandler,
  decodeYearOptionsHandler,
  getHealthStatusOptionsHandler,
} from 'utils';
import { OptionContext } from 'context';

function AdditionalForm() {
  const {
    options: { yearOptions, subjectOptions },
  } = useContext(OptionContext);
  const { values } = useFormikContext<StaffInterface>();
  const { getInformationOptionHandler } = useOptionHook();
  const relationOptions = getInformationOptionHandler(InformationEnum.RELATION);
  const positionOptions = getInformationOptionHandler(InformationEnum.POSITION);
  const levelOptions = getInformationOptionHandler(InformationEnum.LEVEL);
  const rankOptions = getInformationOptionHandler(InformationEnum.RANK);
  const healthStatusOptions = getHealthStatusOptionsHandler();

  return (
    <div className={'flex flex-col gap-3'}>
      <FormWrapperComponent title={'Professional Details'}>
        <div className={'flex flex-col gap-3'}>
          <div className={'grid grid-cols-3 gap-3 items-start'}>
            <MySelectField
              option={{
                selectOptions: decodeYearOptionsHandler(
                  yearOptions,
                  YearTypeEnum.ACADEMIC,
                ),
              }}
              inputSize={'sm'}
              name={'year_id'}
              label={'Year'}
              type={'date'}
              isRequired
            />
            <MyTextField
              inputSize={'sm'}
              name={'appointed_date'}
              label={'Appointed on'}
              isRequired
              type={'date'}
            />
            <MyTextField
              inputSize={'sm'}
              name={'promoted_on'}
              label={'Promoted on'}
              type={'date'}
            />
            <MySelectField
              option={{
                selectOptions: [],
              }}
              inputSize={'sm'}
              name={'promotion_type'}
              label={'Promotion type'}
            />
            <MySelectField
              option={{
                selectOptions: decodeInformationOptionsHandler(levelOptions),
              }}
              inputSize={'sm'}
              name={'level_id'}
              label={'Level'}
              isRequired
            />{' '}
            <MySelectField
              option={{
                selectOptions: decodeInformationOptionsHandler(rankOptions),
              }}
              inputSize={'sm'}
              name={'rank_id'}
              label={'Rank'}
              isRequired
            />
            <MySelectField
              option={{
                selectOptions: decodeInformationOptionsHandler(positionOptions),
              }}
              inputSize={'sm'}
              name={'position_id'}
              label={'Position'}
              isRequired
            />
            <MyTextField
              type={'number'}
              inputSize={'sm'}
              name={'previous_grade'}
              label={'Previous Grade'}
              placeholder={'eg: 1'}
            />
            <MyTextField
              type={'number'}
              inputSize={'sm'}
              placeholder={'eg: 2'}
              name={'current_grade'}
              label={'Current Grade'}
            />
            <MySelectField
              option={{
                selectOptions: decodeSubjectOptionsHandler(subjectOptions),
              }}
              inputSize={'sm'}
              name={'appointed_subject'}
              label={'Appointed Subject'}
            />
            <MySelectField
              option={{
                selectOptions: decodeSubjectOptionsHandler(subjectOptions),
              }}
              inputSize={'sm'}
              name={'major_subject'}
              label={'Major Subject'}
            />
          </div>
        </div>
      </FormWrapperComponent>

      <FormWrapperComponent title={'Emergency Contact Details'}>
        <div className={'grid grid-cols-3 gap-3 items-start'}>
          <MyTextField
            isRequired
            inputSize={'sm'}
            placeholder={'eg: John Doe'}
            label={'Name'}
            name={'emergency_contact_person_name'}
          />
          <MySelectField
            isRequired
            inputSize={'sm'}
            option={{
              selectOptions: decodeInformationOptionsHandler(
                relationOptions,
                'category',
              ),
            }}
            label={'Relation'}
            name={'emergency_contact_person_relation'}
          />
          <MyTextField
            isRequired
            inputSize={'sm'}
            placeholder={'eg: +977 '}
            label={'Contact Number'}
            name={'emergency_contact_person_contact_no'}
          />
        </div>
      </FormWrapperComponent>
      <FormWrapperComponent title={'Health'}>
        <div className={'grid grid-cols-3 items-start'}>
          <div className={'flex flex-col gap-3'}>
            <MySelectField
              inputSize={'sm'}
              option={{
                selectOptions: healthStatusOptions,
              }}
              isRequired
              label={'Status'}
              name={'status'}
            />
            <MySelectField
              isCreatable
              inputSize={'sm'}
              option={{
                selectOptions: [],
              }}
              label={'Diseases'}
              name={'disease'}
            />
            <MySelectField
              isCreatable
              inputSize={'sm'}
              option={{
                selectOptions: [],
              }}
              label={'Medications'}
              name={'medications'}
            />
            <MyTextAreaInput inputSize={'sm'} label={'Notes'} name={'notes'} />
          </div>
        </div>
      </FormWrapperComponent>
    </div>
  );
}

export default AdditionalForm;
