import React, { useContext } from 'react';
import { FormWrapperComponent, NameValueComponent } from 'components';
import { OptionContext } from 'context';
import { GenderOptionObj, MaritalOptionObj } from 'utils';
import { ConstantEnum } from 'interfaces';

import { StaffContext } from '../context';

function GeneralForm() {
  const { staffDetails } = useContext(StaffContext);
  const {
    optionObjects: { informationOptionsObject, bankOptionsObject },
  } = useContext(OptionContext);
  const isNepali =
    informationOptionsObject[staffDetails?.nationality]?.sub_category ===
    ConstantEnum.NEPALESE;
  return (
    <div className={'flex flex-col gap-3'}>
      <FormWrapperComponent title={''}>
        <div className={'grid grid-cols-4 gap-3 items-start'}>
          <NameValueComponent
            value={staffDetails?.hired_year || '-'}
            name={'Hired year'}
          />
          <NameValueComponent
            name={'Hired by'}
            value={
              informationOptionsObject[staffDetails?.hired_by]?.sub_category ||
              '-'
            }
          />
        </div>
      </FormWrapperComponent>
      <div className={'grid grid-cols-4 gap-3 items-start'}>
        <NameValueComponent
          abbreviation={'BS'}
          name={'Date of birth'}
          value={staffDetails?.dob_bs || '-'}
        />
        <NameValueComponent
          abbreviation={'AD'}
          name={'Date of birth'}
          value={staffDetails?.dob_ad || '-'}
        />
        <NameValueComponent
          name={'Gender'}
          value={GenderOptionObj[staffDetails?.gender] || '-'}
        />
        <NameValueComponent
          name={'Marital status'}
          value={MaritalOptionObj[staffDetails?.marital_status] || '-'}
        />
      </div>
      <div className={'grid grid-cols-4 gap-3 items-start'}>
        <NameValueComponent
          value={
            informationOptionsObject[staffDetails?.nationality]?.sub_category ||
            '-'
          }
          name={'Nationality'}
        />
        <NameValueComponent
          value={staffDetails?.citizenship_no || '-'}
          name={isNepali ? 'Citizenship No.' : 'Passport No.'}
        />
      </div>
      <FormWrapperComponent title={'Family'}>
        <div className={'grid grid-cols-4 gap-3  items-start'}>
          <NameValueComponent
            value={staffDetails?.father_name || '-'}
            name={'Father name'}
          />
          <NameValueComponent
            value={staffDetails?.mother_name || '-'}
            name={'Mother name'}
          />
          {staffDetails?.marital_status === 0 && (
            <NameValueComponent
              value={staffDetails?.spouse_name || '-'}
              name={'Spouse name'}
            />
          )}
        </div>
      </FormWrapperComponent>
      <FormWrapperComponent title={'Contact Information'}>
        <div className={'grid grid-cols-4 gap-3  items-start'}>
          <NameValueComponent
            value={staffDetails?.permanent_address || '-'}
            name={'Permanent address'}
          />
          <NameValueComponent
            value={staffDetails?.temporary_address || '-'}
            name={'Residential address'}
          />
          <NameValueComponent
            value={staffDetails?.contact_no || '-'}
            name={'Contact'}
          />
          <NameValueComponent
            value={staffDetails?.email || '-'}
            name={'Email'}
          />
        </div>
      </FormWrapperComponent>
      <FormWrapperComponent title={'Bank Information'}>
        <div className={'grid grid-cols-3 gap-3  items-start'}>
          <NameValueComponent
            value={bankOptionsObject[staffDetails?.bank_id]?.name || '-' || '-'}
            name={'Name'}
          />
          <NameValueComponent
            value={staffDetails?.account_no || '-'}
            name={'Account No.'}
          />
          <NameValueComponent
            value={staffDetails?.branch || '-'}
            name={'Branch'}
          />
        </div>
      </FormWrapperComponent>
      <FormWrapperComponent title={'Document Information'}>
        <div className={'grid grid-cols-3 gap-3  items-start'}>
          <NameValueComponent
            value={staffDetails?.license_no || '-'}
            name={"Teacher's License No."}
          />
          <NameValueComponent
            value={staffDetails?.license_issued_date || '-'}
            name={'License issued date'}
          />
          <NameValueComponent
            value={staffDetails?.insurance_no || '-'}
            name={'Insurance No.'}
          />
          <NameValueComponent
            value={staffDetails?.pf_no || '-'}
            name={'Provident fund No.'}
          />
          <NameValueComponent
            value={staffDetails?.trk_no || '-'}
            name={'TRK No.'}
          />
          <NameValueComponent
            value={staffDetails?.pan_no || '-'}
            name={'PAN No.'}
          />
          <NameValueComponent
            value={staffDetails?.cit_no || '-'}
            name={'CIT No.'}
          />
        </div>
      </FormWrapperComponent>
      <FormWrapperComponent title={'Other Information'}>
        <div className={'flex flex-col gap-3  '}>
          <div className={'grid grid-cols-3 gap-3  items-start'}>
            <NameValueComponent
              value={
                informationOptionsObject[staffDetails?.mother_tongue]
                  ?.sub_category || '-'
              }
              name={'Mother tongue'}
            />
            <NameValueComponent
              value={
                informationOptionsObject[staffDetails?.caste_id]
                  ?.sub_category || '-'
              }
              name={'Caste'}
            />
            <NameValueComponent
              value={
                informationOptionsObject[staffDetails?.disability_id]
                  ?.sub_category || '-'
              }
              name={'Disability'}
            />
          </div>
        </div>
      </FormWrapperComponent>
    </div>
  );
}

export default GeneralForm;
