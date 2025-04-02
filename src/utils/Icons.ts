import { AppIconType } from "interfaces";
import { Bs0Circle, BsThreeDotsVertical } from "react-icons/bs";
import type { IconType } from "react-icons";
import { LuBox, LuDot, LuDownload } from "react-icons/lu";
import {
  RiCoupon2Line,
  RiFlightTakeoffFill,
  RiUserFollowLine,
  RiUserSharedLine,
} from "react-icons/ri";
import { RxHome } from "react-icons/rx";
import { BiWallet } from "react-icons/bi";
import { GoCheckCircleFill, GoChevronRight, GoDotFill } from "react-icons/go";
import { LiaShoppingCartSolid } from "react-icons/lia";
import { HiOutlineUsers } from "react-icons/hi";
import {
  IoAddOutline,
  IoArrowBack,
  IoChatbubbleEllipsesOutline,
  IoNotificationsOutline,
  IoPrint,
  IoReceiptOutline,
  IoSearch,
} from "react-icons/io5";
import { MdOutlineAddBox, MdOutlineDeleteSweep } from "react-icons/md";
import { VscSettings } from "react-icons/vsc";
import { FaCheck } from "react-icons/fa6";
import { FiEdit } from "react-icons/fi";
import { AiOutlineMenu } from "react-icons/ai";
import {
  IoIosArrowBack,
  IoIosLogOut,
  IoIosRadioButtonOff,
  IoIosRadioButtonOn,
  IoMdCloseCircle,
  IoMdRefresh,
} from "react-icons/io";
import { GiWeight } from "react-icons/gi";
import { FaRegUserCircle } from "react-icons/fa";
import { PiHandWithdraw } from "react-icons/pi";

export function getIconsHandler(iconType: AppIconType): IconType {
  switch (iconType) {
    case AppIconType.CUSTOMER:
      return HiOutlineUsers;
    case AppIconType.KYC:
      return RiUserFollowLine;
    case AppIconType.DOT:
      return GoDotFill;
    case AppIconType.PRINT:
      return IoPrint;
    case AppIconType.HOME:
      return RxHome;
    case AppIconType.CONFIGURE:
      return VscSettings;
    case AppIconType.NOTIFICATION:
      return IoNotificationsOutline;
    case AppIconType.CHECK:
      return FaCheck;
    case AppIconType.USER:
      return FaRegUserCircle;
    case AppIconType.REFERRAL:
      return RiUserSharedLine;
    case AppIconType.COUPON:
      return RiCoupon2Line;
    case AppIconType.RECEIPT:
      return IoReceiptOutline;
    case AppIconType.CLOSE_FILL:
      return IoMdCloseCircle;
    case AppIconType.SUPPORT:
      return IoChatbubbleEllipsesOutline;
    case AppIconType.REFRESH:
      return IoMdRefresh;
    case AppIconType.DOWNLOAD:
      return LuDownload;
    case AppIconType.RADIO_OFF:
      return IoIosRadioButtonOff;
    case AppIconType.RADIO_ON:
      return IoIosRadioButtonOn;
    case AppIconType.WEIGHT:
      return GiWeight;
    case AppIconType.CHECK_CIRCLE:
      return GoCheckCircleFill;
    case AppIconType.EDIT:
      return FiEdit;
    case AppIconType.ADD_BOX:
      return MdOutlineAddBox;
    case AppIconType.DOTS:
      return BsThreeDotsVertical;
    case AppIconType.MORE_MENU:
      return AiOutlineMenu;
    case AppIconType.PARCEL:
      return LuBox;
    case AppIconType.TRANSFER:
      return RiFlightTakeoffFill;
    case AppIconType.ADD:
      return IoAddOutline;
    case AppIconType.SEARCH:
      return IoSearch;
    case AppIconType.WALLET:
      return BiWallet;
    case AppIconType.RIGHT_ARROW:
      return GoChevronRight;
    case AppIconType.BACK:
      return IoArrowBack;
    case AppIconType.LOGOUT:
      return IoIosLogOut;
    case AppIconType.WITHDRAW:
      return PiHandWithdraw;
    case AppIconType.LOGISTICS:
      return LiaShoppingCartSolid;
    case AppIconType.DELETE:
      return MdOutlineDeleteSweep;
    default:
      return Bs0Circle;
  }
}
