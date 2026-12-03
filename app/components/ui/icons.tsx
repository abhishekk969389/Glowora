import type { IconType } from "react-icons";
import {
  FaFacebookF,
  FaInstagram,
  FaPinterestP,
  FaTwitter,
} from "react-icons/fa";
import {
  FiArrowRight,
  FiAward,
  FiDroplet,
  FiMail,
  FiMapPin,
  FiMessageSquare,
  FiPhone,
  FiPhoneCall,
  FiSend,
  FiShield,
  FiSun,
  FiUser,
} from "react-icons/fi";

export const iconMap: Record<string, IconType> = {
  FaFacebookF,
  FaInstagram,
  FaPinterestP,
  FaTwitter,
  FiArrowRight,
  FiAward,
  FiDroplet,
  FiMail,
  FiMapPin,
  FiMessageSquare,
  FiPhone,
  FiPhoneCall,
  FiSend,
  FiShield,
  FiSun,
  FiUser,
};

export function getIcon(name: string): IconType {
  const Icon = iconMap[name];
  if (!Icon) {
    return FiArrowRight;
  }
  return Icon;
}
