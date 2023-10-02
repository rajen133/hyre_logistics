import React, { useContext } from 'react';

import Popup from 'reactjs-popup';

import { AppContext } from 'context';
import { getIconHelper } from 'utils';
import { BreadcrumbInterface, IconTypeEnum } from 'interfaces';
import { MyButton } from 'components';
import { NavLink, useNavigate } from 'react-router-dom';
import Logo from 'assets/images/gsLogo.png';
import './styles.css';
import { PageLinks } from 'routes';
interface PropsInterface {
  title?: string;
  breadcrumb?: BreadcrumbInterface[];
}
function TopNavComponent({ title, breadcrumb }: PropsInterface) {
  const {
    handlers,
    state: { profileDetails },
  } = useContext(AppContext);
  const NotificationIcon = getIconHelper(IconTypeEnum.NOTIFICATION);
  const RightIcon = getIconHelper(IconTypeEnum.RIGHT);
  const LogoutIcon = getIconHelper(IconTypeEnum.LOG_OUT);
  const UserIcon = getIconHelper(IconTypeEnum.USER);
  const PasswordIcon = getIconHelper(IconTypeEnum.PASSWORD);
  const navigate = useNavigate();
  return (
    <div className={'flex items-center justify-between py-4 '}>
      <div className={'flex flex-col'}>
        <h1 className={'font-displayBold text-[22px]'} id="top-nav-title">
          {title}
        </h1>
        {breadcrumb?.length > 0 && (
          <div className={'flex gap-2'}>
            {breadcrumb?.map((e, key) => {
              let isLastItem = key === breadcrumb?.length - 1;
              return (
                <span
                  onClick={e?.path ? () => navigate(e?.path) : undefined}
                  key={key}
                  className={'flex items-center text-[14px]'}
                >
                  {e?.name} {!isLastItem && <RightIcon />}
                </span>
              );
            })}
          </div>
        )}
      </div>
      <div className={'flex items-center gap-6'}>
        <MyButton
          size={'md'}
          name={'Change Logs'}
          isOutline
          onClick={() => {}}
        />
        <div className={'relative'} data-testid={'topNav-notification'}>
          <NotificationIcon className={'text-[30px] text-black'} />
        </div>
        <div>
          <Popup
            key={`tp-sd`}
            position={'bottom right'}
            on={['click']}
            contentStyle={{
              backgroundColor: 'white',
              width: '250px',
            }}
            arrow
            arrowStyle={{ color: 'white' }}
            trigger={() => (
              <button>
                <div className={'flex items-center gap-2 '}>
                  {profileDetails?.image ? (
                    <div
                      className={
                        ' w-[40px] h-[40px] flex items-center bg-white  justify-center  rounded-full'
                      }
                    >
                      <img
                        src={profileDetails?.image || Logo}
                        className={'h-full w-full object-contain rounded-full'}
                        alt={'profile'}
                      />
                    </div>
                  ) : (
                    <div
                      className={
                        'flex items-center justify-center bg-primary text-white font-semibold cursor-pointer rounded-full h-[40px] w-[40px] text-[16px]'
                      }
                    >
                      <span>{profileDetails?.name?.charAt(0)}</span>
                    </div>
                  )}
                  <div
                    className={
                      'flex  flex-col text-left w-[120px] overflow-hidden '
                    }
                  >
                    <span
                      title={profileDetails?.name}
                      className={
                        'font-semibold truncate text-[15px] text-black '
                      }
                    >
                      {profileDetails?.name}
                    </span>
                    <span className={' truncate text-[14px] text-gray-500 '}>
                      {profileDetails?.role?.role}
                    </span>
                  </div>
                </div>
              </button>
            )}
          >
            <div className={'flex flex-col gap-2 p-2'}>
              <span className={'text-gray-500 text-[14px]'}>My Account</span>
              <div className={'flex flex-col gap-2 '}>
                <NavLink
                  to={PageLinks.profile.profileDetails}
                  className="setting_navLink"
                >
                  <UserIcon className="text-[16px] text-black" />{' '}
                  <span>My Profile</span>
                </NavLink>
                <NavLink
                  to={PageLinks.profile.changePassword}
                  className="setting_navLink"
                >
                  <PasswordIcon className="text-[16px] text-black" />{' '}
                  <span>Change Password</span>
                </NavLink>
                <div
                  className="setting_navLink border-none"
                  onClick={handlers?.logoutHandler}
                >
                  <LogoutIcon className="text-[16px] text-black" />{' '}
                  <span>Log Out</span>
                </div>
              </div>
            </div>
          </Popup>
        </div>
      </div>
    </div>
  );
}

export default TopNavComponent;
