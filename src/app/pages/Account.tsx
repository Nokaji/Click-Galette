import { Link } from "react-router";
import {
  Package,
  User,
  CreditCard,
  Tag,
  Bell,
  HelpCircle,
  Info,
  LogOut,
  ChevronRight,
  Star,
  TrendingUp,
  Award,
  ShoppingBag,
  Settings,
  Heart,
} from "lucide-react";
import imgFrame7 from "figma:asset/2a881293add6d3d3072225e8910d1cad7e905f76.png";
import BottomNav from "../components/BottomNav";

// Mock user data - en production, récupérer depuis l'API
const userData = {
  name: "Jean-Pierre Pkolda",
  email: "jeanpierre.pkolda@gmail.com",
  memberSince: "Février 2024",
  level: "Gold",
  points: 2450,
  totalOrders: 47,
  totalSpent: 3000,
  favoriteItem: "La Complète Royal",
};

const stats = [
  {
    label: "Commandes",
    value: userData.totalOrders,
    icon: ShoppingBag,
    color: "#FFC219",
  },
  {
    label: "Points fidélité",
    value: userData.points,
    icon: Star,
    color: "#52FB1E",
  },
  {
    label: "Dépensé",
    value: `${userData.totalSpent}€`,
    icon: TrendingUp,
    color: "#FF6B6B",
  },
];

const menuSections = [
  {
    title: "Mon compte",
    items: [
      {
        label: "Mes commandes",
        icon: Package,
        link: "/orders",
        badge: "3 en cours",
      },
      { label: "Mes informations", icon: User, link: "/info" },
      {
        label: "Moyens de paiement",
        icon: CreditCard,
        link: "/payment",
        badge: "2 cartes",
      },
      { label: "Adresses", icon: Settings, link: "/info", badge: "1 adresse" },
    ],
  },
  {
    title: "Avantages",
    items: [
      {
        label: "Cartes de promotion",
        icon: Tag,
        link: "/promo",
        badge: "5 disponibles",
      },
      { label: "Programme fidélité", icon: Award, link: "/promo" },
      { label: "Mes favoris", icon: Heart, link: "/menu", badge: "8 galettes" },
    ],
  },
  {
    title: "Paramètres",
    items: [
      { label: "Notifications", icon: Bell, link: "/notifications" },
      { label: "Besoin d'aide", icon: HelpCircle, link: "/help" },
      { label: "À propos", icon: Info, link: "/about" },
    ],
  },
];

export default function Account() {
  return (
    <div className="bg-[#F8F8F8] content-stretch flex flex-col gap-[10px] items-center justify-center overflow-clip py-[10px] relative size-full">
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start min-h-px min-w-px overflow-clip relative w-full">
        <div className="content-stretch flex flex-[1_0_0] flex-col items-center min-h-px min-w-px overflow-y-auto relative w-full">
          {/* Header with gradient */}
          <div className="relative shrink-0 w-full bg-gradient-to-br from-[#FFC219] to-[#FFD145] pt-[20px] pb-[30px] px-[20px]">
            {/* Profile section */}
            <div className="flex items-center gap-[15px] mb-[20px]">
              <div className="relative">
                <img
                  alt="Profile"
                  className="rounded-full size-[80px] object-cover border-4 border-white shadow-lg"
                  src={imgFrame7}
                />
                <div className="absolute -bottom-1 -right-1 bg-[#52FB1E] rounded-full p-[6px] border-2 border-white shadow-md">
                  <Award className="size-[16px] text-white" />
                </div>
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-[8px] mb-[4px]">
                  <p className="font-['Poppins:Bold',sans-serif] text-[20px] text-white">
                    {userData.name}
                  </p>
                </div>
                <p className="font-['Poppins:Regular',sans-serif] text-[13px] text-white/90 mb-[4px]">
                  {userData.email}
                </p>
                <div className="flex items-center gap-[6px]">
                  <div className="bg-white/30 backdrop-blur-sm px-[10px] py-[3px] rounded-[6px]">
                    <p className="font-['Poppins:Bold',sans-serif] text-[11px] text-white">
                      Membre {userData.level} ⭐
                    </p>
                  </div>
                  <p className="font-['Poppins:Regular',sans-serif] text-[11px] text-white/80">
                    Depuis {userData.memberSince}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-[10px]">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={index}
                    className="bg-white/95 backdrop-blur-sm rounded-[12px] p-[12px] text-center shadow-md"
                  >
                    <div className="flex justify-center mb-[6px]">
                      <div className="bg-[#FFF9E6] rounded-full p-[8px]">
                        <Icon
                          className="size-[18px]"
                          style={{ color: stat.color }}
                        />
                      </div>
                    </div>
                    <p className="font-['Poppins:Bold',sans-serif] text-[16px] text-black mb-[2px]">
                      {stat.value}
                    </p>
                    <p className="font-['Poppins:Regular',sans-serif] text-[10px] text-[#666]">
                      {stat.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Menu sections */}
          <div className="w-full px-[20px] py-[20px] space-y-[25px]">
            {menuSections.map((section, sectionIndex) => (
              <div key={sectionIndex} className="space-y-[12px]">
                <p className="font-['Poppins:Bold',sans-serif] text-[14px] text-[#666] uppercase tracking-wide px-[5px]">
                  {section.title}
                </p>

                <div className="bg-white rounded-[15px] shadow-sm border border-[#E5E5E5] overflow-hidden">
                  {section.items.map((item, itemIndex) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={itemIndex}
                        to={item.link}
                        className={`flex items-center justify-between p-[16px] hover:bg-[#FFF9E6] transition-colors ${
                          itemIndex !== section.items.length - 1
                            ? "border-b border-[#F5F5F5]"
                            : ""
                        }`}
                      >
                        <div className="flex items-center gap-[15px]">
                          <div className="bg-[#FFF9E6] rounded-[10px] p-[10px]">
                            <Icon className="size-[20px] text-[#FFC219]" />
                          </div>
                          <div>
                            <p className="font-['Poppins:Medium',sans-serif] text-[15px] text-black">
                              {item.label}
                            </p>
                            {item.badge && (
                              <p className="font-['Poppins:Regular',sans-serif] text-[11px] text-[#999] mt-[2px]">
                                {item.badge}
                              </p>
                            )}
                          </div>
                        </div>
                        <ChevronRight className="size-[20px] text-[#CCC]" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* Loyalty Progress */}
            <div className="bg-gradient-to-br from-[#FFF9E6] to-white rounded-[15px] p-[20px] border-2 border-[#FFC219] shadow-md">
              <div className="flex items-center justify-between mb-[12px]">
                <div className="flex items-center gap-[10px]">
                  <div className="bg-[#FFC219] rounded-full p-[8px]">
                    <Star className="size-[18px] text-white" />
                  </div>
                  <div>
                    <p className="font-['Poppins:Bold',sans-serif] text-[15px] text-black">
                      Programme fidélité
                    </p>
                    <p className="font-['Poppins:Bold',sans-serif] text-[11px] text-[#666]">
                      Niveau Gold
                    </p>
                  </div>
                </div>
                <p className="font-['Poppins:Bold',sans-serif] text-[18px] text-[#FFC219]">
                  {userData.points} pts
                </p>
              </div>

              {/* Progress bar */}
              <div className="mb-[10px]">
                <div className="bg-[#E5E5E5] rounded-[10px] h-[10px] overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-[#FFC219] to-[#FFD145] h-full rounded-[10px] transition-all duration-500"
                    style={{ width: `${(userData.points % 3000) / 30}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <p className="font-['Poppins:Regular',sans-serif] text-[11px] text-[#666]">
                  {3000 - (userData.points % 3000)} points pour le niveau
                  Platinum
                </p>
                <Link
                  to="/promo"
                  className="font-['Poppins:Bold',sans-serif] text-[11px] text-[#FFC219] hover:underline"
                >
                  Détails →
                </Link>
              </div>
            </div>

            {/* Favorite Item */}
            <div className="bg-white rounded-[15px] p-[16px] border border-[#E5E5E5] shadow-sm">
              <div className="flex items-center gap-[12px]">
                <div className="text-[40px]">🥞</div>
                <div className="flex-1">
                  <p className="font-['Poppins:Regular',sans-serif] text-[11px] text-[#999] mb-[2px]">
                    Votre galette préférée
                  </p>
                  <p className="font-['Poppins:Bold',sans-serif] text-[14px] text-black mb-[4px]">
                    {userData.favoriteItem}
                  </p>
                  <p className="font-['Poppins:Regular',sans-serif] text-[11px] text-[#666]">
                    Commandée 12 fois
                  </p>
                </div>
                <Link
                  to="/menu"
                  className="bg-[#FFC219] hover:bg-[#FFD145] rounded-[10px] px-[15px] py-[10px] font-['Poppins:Medium',sans-serif] text-[12px] text-white transition-colors"
                >
                  Commander
                </Link>
              </div>
            </div>

            {/* Logout button */}
            <Link
              to="/login"
              className="flex items-center justify-center gap-[10px] bg-white hover:bg-[#FFE8E8] border-2 border-[#E5E5E5] hover:border-[#FF4444] py-[15px] rounded-[12px] font-['Poppins:Medium',sans-serif] text-[15px] text-[#666] hover:text-[#FF4444] transition-all shadow-sm"
            >
              <LogOut className="size-[20px]" />
              Se déconnecter
            </Link>

            {/* Version */}
            <div className="text-center py-[20px]">
              <p className="font-['Poppins:Regular',sans-serif] text-[11px] text-[#999]">
                Click & Galette v1.0.0
              </p>
              <p className="font-['Poppins:Regular',sans-serif] text-[10px] text-[#CCC] mt-[4px]">
                Made with ❤️ in France
              </p>
            </div>
          </div>
        </div>

        <BottomNav active="account" />
      </div>
      <div className="bg-black h-[5px] rounded-[100px] shrink-0 w-[134px]" />
    </div>
  );
}
