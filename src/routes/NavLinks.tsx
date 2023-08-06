import { IconTypeEnum, NavLinkInterface } from "interfaces";
import { PageLinks } from "./index";
import { getIconHelper } from "utils";

const NavLinks: NavLinkInterface[] = [
  {
    icon: getIconHelper(IconTypeEnum?.DASHBOARD),
    name: "Dashboard",
    path: "/",
  },
  {
    icon: getIconHelper(IconTypeEnum?.SETTING),
    name: "Setting",
    children: [
      {
        name: "Grade",
        children: [
          {
            path: PageLinks?.grade?.viewGrade,
            name: "View Grade",
          },
          {
            path: PageLinks?.grade?.createGrade,
            name: "Add Grade",
          },
        ],
      },
      {
        name: "Section",
        children: [
          {
            path: PageLinks?.section?.viewSection,
            name: "View Section",
          },
          {
            path: PageLinks?.section?.createSection,
            name: "Add Section",
          },
        ],
      },
    ],
  },
];

export default NavLinks;
