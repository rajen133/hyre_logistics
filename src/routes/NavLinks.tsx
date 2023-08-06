import { IconTypeEnum, NavLinkInterface } from 'interfaces';
import { PageLinks } from './index';
import { getIconHelper } from 'utils';

const NavLinks: NavLinkInterface[] = [
  {
    icon: getIconHelper(IconTypeEnum?.DASHBOARD),
    name: 'Dashboard',
    path: '/',
  },
  {
    icon: getIconHelper(IconTypeEnum?.SETTING),
    name: 'Setting',
    children: [
      {
        name: 'Grade',
        children: [
          {
            path: PageLinks?.grade?.createGrade,
            name: 'Add',
          },
          {
            path: PageLinks?.grade?.viewGrade,
            name: 'List',
          },
        ],
      },
      {
        name: 'Section',
        children: [
          {
            path: PageLinks?.section?.createSection,
            name: 'Add',
          },
          {
            path: PageLinks?.section?.viewSection,
            name: 'List',
          },
        ],
      },
    ],
  },
];

export default NavLinks;
