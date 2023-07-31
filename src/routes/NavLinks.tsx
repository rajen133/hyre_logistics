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
        path: PageLinks?.settings?.class,
        name: "Class",
        children: [
          {
            path: PageLinks?.settings?.class,
            name: "Add Class",
          },
          {
            path: PageLinks?.settings?.class,
            name: "View Class",
          },
        ],
      },
      {
        path: PageLinks?.settings?.subject,
        name: "Subject",
      },
      {
        path: PageLinks?.settings?.section,
        name: "Section",
      },
      {
        path: PageLinks?.settings?.year,
        name: "Year",
      },
    ],
  },
];

export default NavLinks;
