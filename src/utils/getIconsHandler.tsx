import { IconTypeEnum } from "interfaces";
import {
  IoIosAdd,
  IoIosNotificationsOutline,
  IoIosClose,
  IoMdJournal,
} from "react-icons/io";
import {
  AiOutlineCalendar,
  AiOutlineCheckCircle,
  AiOutlineCheck,
  AiOutlineSearch,
  AiFillCaretDown,
  AiFillCaretUp,
  AiOutlineCloudUpload,
  AiOutlineCloudDownload,
} from "react-icons/ai";
import {
  BsArrowLeftShort,
  BsBuilding,
  BsImages,
  BsQuestionCircle,
  BsSquare,
  BsSquareFill,
  BsToggleOff,
  BsToggleOn,
} from "react-icons/bs";
import {
  BiChevronLeft,
  BiChevronRight,
  BiEdit,
  BiPhone,
  BiTrash,
} from "react-icons/bi";
import {
  MdOutlineBed,
  MdOutlineDeleteSweep,
  MdOutlineTimer,
  MdOutlineMapsHomeWork,
  MdOutlineGroups,
} from "react-icons/md";
import { HiOutlineLocationMarker } from "react-icons/hi";
import { FiFileText } from "react-icons/fi";
import { AiOutlineSetting } from "react-icons/ai";
import { RxDashboard } from "react-icons/rx";
import { PiParallelogram, PiStudentFill } from "react-icons/pi";
import { MdLogout } from "react-icons/md";
import { BiUser } from "react-icons/bi";
import { IoRadioButtonOffSharp, IoRadioButtonOnSharp } from "react-icons/io5";
import { RiKey2Line, RiLockPasswordLine } from "react-icons/ri";
import { TbCirclesRelation, TbMail } from "react-icons/tb";

const getIconHelper = (iconType?: IconTypeEnum) => {
  switch (iconType) {
    case IconTypeEnum.PASSWORD:
      return RiLockPasswordLine;
    case IconTypeEnum.STUDENT:
      return PiStudentFill;
    case IconTypeEnum.STAFF:
      return MdOutlineGroups;
    case IconTypeEnum.LEFT_ARROW:
      return BsArrowLeftShort;
    case IconTypeEnum.RADIO:
      return IoRadioButtonOnSharp;
    case IconTypeEnum.RADIO_CIRCLE:
      return IoRadioButtonOffSharp;
    case IconTypeEnum.EMAIL:
      return TbMail;
    case IconTypeEnum.PHONE:
      return BiPhone;
    case IconTypeEnum.RELATION:
      return TbCirclesRelation;
    case IconTypeEnum.KEY:
      return RiKey2Line;
    case IconTypeEnum.UPLOAD:
      return AiOutlineCloudUpload;
    case IconTypeEnum.DOWNLOAD:
      return AiOutlineCloudDownload;
    case IconTypeEnum.JOURNAL:
      return IoMdJournal;
    case IconTypeEnum.FILE:
      return FiFileText;
    case IconTypeEnum.LOG_OUT:
      return MdLogout;
    case IconTypeEnum.USER:
      return BiUser;
    case IconTypeEnum.CHANGE_LOG:
      return PiParallelogram;
    case IconTypeEnum.DASHBOARD:
      return RxDashboard;
    case IconTypeEnum.UP:
      return AiFillCaretUp;
    case IconTypeEnum.DOWN:
      return AiFillCaretDown;
    case IconTypeEnum.PROPERTY:
      return MdOutlineMapsHomeWork;
    case IconTypeEnum.SETTING:
      return AiOutlineSetting;
    case IconTypeEnum.UNIT:
      return MdOutlineBed;
    case IconTypeEnum.CHECK:
      return AiOutlineCheck;
    case IconTypeEnum.Images:
      return BsImages;
    case IconTypeEnum.CLOSE:
      return IoIosClose;
    case IconTypeEnum.UN_CHECK:
      return AiOutlineCheckCircle;
    case IconTypeEnum.TOGGLE_OFF:
      return BsToggleOff;
      break;
    case IconTypeEnum.TOGGLE_ON:
      return BsToggleOn;
      break;
    case IconTypeEnum.LEFT:
      return BiChevronLeft;
      break;
    case IconTypeEnum.BUILDING:
      return BsBuilding;
      break;
    case IconTypeEnum.EDIT:
      return BiEdit;
      break;
    case IconTypeEnum.ADDRESS:
      return HiOutlineLocationMarker;
    case IconTypeEnum.SQUARE_CHECK:
      return BsSquare;
    case IconTypeEnum.SQUARE_FILL:
      return BsSquareFill;
    case IconTypeEnum.ARCHIVE:
      return MdOutlineDeleteSweep;
    case IconTypeEnum.CLOCK:
      return MdOutlineTimer;
      break;
    case IconTypeEnum.ADD:
      return IoIosAdd;
      break;
    case IconTypeEnum.RIGHT:
      return BiChevronRight;
      break;
    case IconTypeEnum.ADDRESS:
      return IoIosAdd;

      break;
    case IconTypeEnum.DELETE:
      return BiTrash;

      break;
    case IconTypeEnum.NOTIFICATION:
      return IoIosNotificationsOutline;
      break;

    case IconTypeEnum.CALENDER:
      return AiOutlineCalendar;
      break;

    case IconTypeEnum.SEARCH:
      return AiOutlineSearch;
      break;
    case IconTypeEnum.QUESTION:
      return BsQuestionCircle;
      break;

    default:
      return IoIosAdd;
  }
};

export default getIconHelper;
