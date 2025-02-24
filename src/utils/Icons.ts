import { AppIconType } from "interfaces";
import { Bs0Circle } from "react-icons/bs";
import type { IconType } from "react-icons";
import { GrHomeRounded } from "react-icons/gr";
import { TbAppsFilled, TbUsersGroup } from "react-icons/tb";
import { LuBox } from "react-icons/lu";
import { RiUserFollowLine } from "react-icons/ri";
import { RxHome } from "react-icons/rx";
import { BiWallet } from "react-icons/bi";
import { FaAngleRight, FaRegUser } from "react-icons/fa";
import { GoChevronLeft, GoChevronRight } from "react-icons/go";
import { LiaShoppingCartSolid } from "react-icons/lia";

export function getIconsHandler(iconType: AppIconType): IconType {
  switch (iconType) {
    case AppIconType.CUSTOMER:
      return TbUsersGroup;
    case AppIconType.KYC:
      return RiUserFollowLine;
    case AppIconType.HOME:
      return RxHome;
    case AppIconType.MORE_MENU:
      return TbAppsFilled;
    case AppIconType.PARCEL:
      return LuBox;
    case AppIconType.WALLET:
      return BiWallet;
    case AppIconType.RIGHT_ARROW:
      return GoChevronRight;
    case AppIconType.BACK:
      return GoChevronLeft;
    case AppIconType.LOGISTICS:
      return LiaShoppingCartSolid;
    default:
      return Bs0Circle;
  }
}
