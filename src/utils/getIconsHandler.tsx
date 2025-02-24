import { IconTypeEnum } from "interfaces";
import {
  IoIosAdd,
  IoIosNotificationsOutline,
  IoIosClose,
  IoMdJournal,
  IoIosWarning,
  IoMdBarcode,
} from "react-icons/io";
import {
  AiOutlineCalendar,
  AiOutlineSearch,
  AiFillCaretDown,
  AiFillCaretUp,
  AiOutlineCloudDownload,
  AiOutlineDollar,
} from "react-icons/ai";
import {
  BsArrowLeftShort,
  BsBuilding,
  BsCalendar2X,
  BsCheck,
  BsFileEarmarkPdf,
  BsImages,
  BsQuestionCircle,
  BsSquare,
  BsSquareFill,
  BsToggleOff,
  BsToggleOn,
} from "react-icons/bs";
import {
  BiBook,
  BiChevronLeft,
  BiChevronRight,
  BiEdit,
  BiPhone,
  BiSolidCloudUpload,
  BiTrash,
} from "react-icons/bi";
import {
  MdOutlineBed,
  MdOutlineDeleteSweep,
  MdOutlineTimer,
  MdOutlineMapsHomeWork,
  MdOutlineGroups,
  MdOutlineBloodtype,
  MdOutlineAssignment,
  MdContentCopy,
  MdFilterList,
  MdOutlineMessage,
  MdRefresh,
  MdOutlineViewTimeline,
} from "react-icons/md";
import { HiOutlineLocationMarker } from "react-icons/hi";
import { FiFileText } from "react-icons/fi";
import { AiOutlineSetting } from "react-icons/ai";
import { RxDashboard } from "react-icons/rx";
import {
  PiParallelogram,
  PiStudentFill,
  PiChalkboardTeacher,
  PiReceipt,
  PiWarehouseDuotone,
} from "react-icons/pi";
import { MdLogout } from "react-icons/md";
import { BiUser } from "react-icons/bi";
import {
  IoRadioButtonOffSharp,
  IoRadioButtonOnSharp,
  IoDuplicateOutline,
  IoLibraryOutline,
  IoAddOutline,
  IoEyeOutline,
} from "react-icons/io5";
import {
  RiAiGenerate,
  RiKey2Line,
  RiListCheck3,
  RiLockPasswordLine,
  RiSchoolLine,
} from "react-icons/ri";
import {
  TbArrowBigDown,
  TbArrowBigDownFilled,
  TbArrowBigUp,
  TbArrowBigUpFilled,
  TbCirclesRelation,
  TbMail,
  TbMoneybag,
  TbReportAnalytics,
} from "react-icons/tb";
import { ImCheckboxUnchecked, ImCheckboxChecked } from "react-icons/im";
import { GoDotFill } from "react-icons/go";
import { LiaBookReaderSolid } from "react-icons/lia";
import { RxCaretSort } from "react-icons/rx";
import { LuSettings2 } from "react-icons/lu";
import {
  FaCheckSquare,
  FaFileExcel,
  FaForumbee,
  FaLock,
  FaMinusSquare,
  FaPrint,
  FaRecycle,
  FaRegChartBar,
  FaRegSquare,
} from "react-icons/fa";
import { TiBusinessCard } from "react-icons/ti";
import { SlSpeech } from "react-icons/sl";
import { GrAnnounce, GrHomeRounded, GrMoney } from "react-icons/gr";

const getIconHelper = (iconType?: IconTypeEnum) => {
  switch (iconType) {
    case IconTypeEnum.INVENTORY:
      return PiWarehouseDuotone;
    case IconTypeEnum.ANNOUNCEMENT:
      return GrAnnounce;
    case IconTypeEnum.REPORT:
      return FaRegChartBar;
    case IconTypeEnum.PAYROLL:
      return TbMoneybag;
    case IconTypeEnum.EYE:
      return IoEyeOutline;
    case IconTypeEnum.FINANCE:
      return AiOutlineDollar;
    case IconTypeEnum.SECURE:
      return FaLock;
    case IconTypeEnum.FEEDBACK_SUGGESTIONS:
      return SlSpeech;
    case IconTypeEnum.TENANT:
      return GrHomeRounded;
    case IconTypeEnum.ROUTINE:
      return MdOutlineViewTimeline;
    case IconTypeEnum.SCHOOL:
      return RiSchoolLine;
    case IconTypeEnum.PASSWORD:
      return RiLockPasswordLine;
    case IconTypeEnum.NOTE:
      return BiBook;
    case IconTypeEnum.PDF:
      return BsFileEarmarkPdf;
    case IconTypeEnum.DISLIKE:
      return TbArrowBigDown;
    case IconTypeEnum.LIKE:
      return TbArrowBigUp;
    case IconTypeEnum.BARCODE:
      return IoMdBarcode;
    case IconTypeEnum.DISLIKE_FILL:
      return TbArrowBigDownFilled;
    case IconTypeEnum.LIKE_FILL:
      return TbArrowBigUpFilled;
    case IconTypeEnum.FORUM:
      return FaForumbee;
    case IconTypeEnum.GENERATE:
      return RiAiGenerate;
    case IconTypeEnum.EXCEL:
      return FaFileExcel;
    case IconTypeEnum.PRINT:
      return FaPrint;
    case IconTypeEnum.BILLING:
      return PiReceipt;
    case IconTypeEnum.SELECTED:
      return FaCheckSquare;
    case IconTypeEnum.UN_SELECTED:
      return FaRegSquare;
    case IconTypeEnum.NOT_ALL_SELECTED:
      return FaMinusSquare;
    case IconTypeEnum.CARD:
      return TiBusinessCard;
    case IconTypeEnum.MESSAGE:
      return MdOutlineMessage;
    case IconTypeEnum.WARNING:
      return IoIosWarning;
    case IconTypeEnum.LEAVE:
      return BsCalendar2X;
    case IconTypeEnum.FILTER:
      return MdFilterList;
    case IconTypeEnum.REFRESH:
      return MdRefresh;
    case IconTypeEnum.COPY:
      return MdContentCopy;
    case IconTypeEnum.DUPLICATE:
      return IoDuplicateOutline;
    case IconTypeEnum.LIBRARY:
      return IoLibraryOutline;
    case IconTypeEnum.CONFIGURATION:
      return LuSettings2;
    case IconTypeEnum.RESULT:
      return TbReportAnalytics;
    case IconTypeEnum.EXAM:
      return LiaBookReaderSolid;
    case IconTypeEnum.TEACHER:
      return PiChalkboardTeacher;
    case IconTypeEnum.SORT:
      return RxCaretSort;
    case IconTypeEnum.TICK:
      return BsCheck;
    case IconTypeEnum.DOT:
      return GoDotFill;
    case IconTypeEnum.ATTENDANCE:
      return RiListCheck3;
    case IconTypeEnum.ASSIGNMENT:
      return MdOutlineAssignment;
    case IconTypeEnum.STUDENT:
      return PiStudentFill;
    case IconTypeEnum.BLOOD_GROUP:
      return MdOutlineBloodtype;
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
      return BiSolidCloudUpload;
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
    case IconTypeEnum.Images:
      return BsImages;
    case IconTypeEnum.CLOSE:
      return IoIosClose;
    case IconTypeEnum.CHECK:
      return ImCheckboxChecked;
    case IconTypeEnum.UN_CHECK:
      return ImCheckboxUnchecked;
    case IconTypeEnum.TOGGLE_OFF:
      return BsToggleOff;
    case IconTypeEnum.TOGGLE_ON:
      return BsToggleOn;
    case IconTypeEnum.LEFT:
      return BiChevronLeft;
    case IconTypeEnum.BUILDING:
      return BsBuilding;
    case IconTypeEnum.EDIT:
      return BiEdit;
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
    case IconTypeEnum.ADD:
      return IoAddOutline;
    case IconTypeEnum.RIGHT:
      return BiChevronRight;
    case IconTypeEnum.DELETE:
      return BiTrash;
    case IconTypeEnum.RECYCLE:
      return FaRecycle;
    case IconTypeEnum.NOTIFICATION:
      return IoIosNotificationsOutline;
    case IconTypeEnum.CALENDER:
      return AiOutlineCalendar;
    case IconTypeEnum.SEARCH:
      return AiOutlineSearch;
    case IconTypeEnum.QUESTION:
      return BsQuestionCircle;
    default:
      return IoIosAdd;
  }
};

export default getIconHelper;
