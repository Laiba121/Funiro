import { TbUserExclamation, TbTruckDelivery, TbListDetails } from "react-icons/tb";
import { FiSearch, FiMenu, FiX } from "react-icons/fi";
import { FaRegHeart, FaLinkedin, FaStar, FaStarHalf, FaRegStar, FaRegEdit  } from "react-icons/fa";
import { AiOutlineShoppingCart, AiFillTwitterCircle } from "react-icons/ai";
import { MdShare, MdOutlineCompareArrows, MdOutlineSupportAgent, MdArrowForwardIos, MdFacebook, MdDelete} from "react-icons/md";
import { BsViewList, BsBagX } from "react-icons/bs";
import { HiViewGrid } from "react-icons/hi";
import { HiOutlineAdjustmentsHorizontal } from "react-icons/hi2";
import { GrTrophy } from "react-icons/gr";
import { PiSealCheck } from "react-icons/pi";
import { BiSolidColor } from "react-icons/bi";

export const AppIcons = {
  User: TbUserExclamation,
  Search: FiSearch,
  Heart: FaRegHeart,
  Cart: AiOutlineShoppingCart,
  Share: MdShare,
  Compare: MdOutlineCompareArrows,
  Hamburger: FiMenu,
  Close: FiX,
  List: BsViewList,
  Grid: HiViewGrid,
  Tune: HiOutlineAdjustmentsHorizontal,
  CartX: BsBagX,
  Trophy: GrTrophy,
  Check: PiSealCheck,
  Shipping: TbTruckDelivery,
  Support: MdOutlineSupportAgent, 
  Arrow: MdArrowForwardIos,
  Facebook: MdFacebook,
  LinkedIn: FaLinkedin,
  Twitter: AiFillTwitterCircle, 
  FullStar: FaStar,
  HalfStar: FaStarHalf,
  EmptyStar: FaRegStar,
};

export const ProductIcons = {
  Delete: MdDelete,
  Update: FaRegEdit, 
  Details: TbListDetails,
  Color: BiSolidColor,
}