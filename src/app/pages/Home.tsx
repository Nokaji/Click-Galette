import { Link } from "react-router";
import {
  ShoppingBag,
  Truck,
  Clock,
  Star,
  Gift,
  Sparkles,
  ChevronRight,
  MapPin,
  Users,
} from "lucide-react";
import svgPaths from "../../imports/svg-dh50y46vky";
import imgFrame17 from "figma:asset/68ac185c0d3c4a7ed5c8afecd61ed2e4f2c2080e.png";
import imgFrame18 from "figma:asset/5e547f54fadc03b9fd29c1364208636108e77c0c.png";
import imgMdiGift from "figma:asset/eada4029fcfa7a58b802815aaef81bffb6dab26e.png";
import BottomNav from "../components/BottomNav";

const popularDishes = [
  {
    id: 1,
    name: "La Complète Royal",
    price: "9.50€",
    rating: 4.9,
    sales: "250+",
  },
  { id: 2, name: "La Forestière", price: "10.00€", rating: 4.8, sales: "180+" },
  { id: 3, name: "La Bretonne", price: "8.50€", rating: 4.7, sales: "220+" },
];

const testimonials = [
  {
    id: 1,
    name: "Marie L.",
    rating: 5,
    text: "Les meilleures galettes de Quimper ! Livraison rapide et toujours chaudes 🔥",
    date: "Il y a 2 jours",
  },
  {
    id: 2,
    name: "Thomas R.",
    rating: 5,
    text: "Le service de livraison par drone est incroyable ! En 10 minutes c'est chez moi 🚁",
    date: "Il y a 5 jours",
  },
  {
    id: 3,
    name: "Sophie M.",
    rating: 5,
    text: "Authentique et délicieux. On retrouve le vrai goût de la Bretagne !",
    date: "Il y a 1 semaine",
  },
];

export default function Home() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[10px] items-center justify-center overflow-clip py-[10px] relative size-full">
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start min-h-px min-w-px overflow-clip relative w-full">
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-center min-h-px min-w-px overflow-x-clip overflow-y-auto relative w-full pb-[20px]">
          {/* Header with logo */}
          <div className="h-[234px] relative shrink-0 w-full">
            <img
              alt=""
              className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
              src={imgFrame17}
            />
            <div className="flex flex-col items-center justify-center size-full">
              <div className="content-stretch flex flex-col gap-[10px] items-center justify-center pt-[60px] px-[44px] relative size-full">
                <div className="h-[163px] relative shrink-0 w-[291px]">
                  <img
                    alt="Click & Galette"
                    className="absolute inset-0 max-w-none object-cover pointer-events-none size-full filter drop-shadow-[0_5px_4px_rgba(0,0,0,0.5)]"
                    src={imgFrame18}
                  />
                </div>
                <Link
                  to="/menu"
                  className="bg-white content-stretch flex gap-[20px] items-center overflow-clip px-[10px] py-[5px] relative rounded-[5px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.15)] shrink-0 w-[342px] hover:shadow-[0px_4px_8px_0px_rgba(0,0,0,0.2)] transition-shadow"
                >
                  <div className="relative shrink-0 size-[24px]">
                    <svg
                      className="absolute block size-full"
                      fill="none"
                      preserveAspectRatio="none"
                      viewBox="0 0 24 24"
                    >
                      <path d={svgPaths.p69a6700} fill="#727272" />
                    </svg>
                  </div>
                  <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#727272] text-[14px] text-center tracking-[0.7px] whitespace-nowrap">
                    <p className="leading-[30px]">Rechercher une galette...</p>
                  </div>
                </Link>
              </div>
            </div>
          </div>

          {/* Welcome message with stats */}
          <div className="content-stretch flex flex-col items-center justify-center overflow-clip px-[20px] relative shrink-0 w-full">
            <div className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[15px] text-black text-center tracking-[0.75px] w-full max-w-[340px] whitespace-pre-wrap mb-[15px]">
              <p className="mb-0">Bonjour Gourmand ! 🖐️</p>
              <p className="mb-0">&nbsp;</p>
              <p>Quelle galette va vous faire craquer aujourd'hui ?</p>
            </div>

            {/* Stats cards */}
            <div className="grid grid-cols-3 gap-[10px] w-full max-w-[340px]">
              <div className="bg-gradient-to-br from-[#FFF9E6] to-[#FFE8A3] rounded-[12px] p-[12px] text-center border border-[#FFC219]/20">
                <div className="flex justify-center mb-[5px]">
                  <Users className="size-[20px] text-[#FFC219]" />
                </div>
                <p className="font-['Poppins:Bold',sans-serif] text-[18px] text-black">
                  2.5K+
                </p>
                <p className="font-['Poppins:Regular',sans-serif] text-[10px] text-[#666]">
                  Clients heureux
                </p>
              </div>
              <div className="bg-gradient-to-br from-[#FFF9E6] to-[#FFE8A3] rounded-[12px] p-[12px] text-center border border-[#FFC219]/20">
                <div className="flex justify-center mb-[5px]">
                  <Star className="size-[20px] text-[#FFC219] fill-[#FFC219]" />
                </div>
                <p className="font-['Poppins:Bold',sans-serif] text-[18px] text-black">
                  4.9
                </p>
                <p className="font-['Poppins:Regular',sans-serif] text-[10px] text-[#666]">
                  Note moyenne
                </p>
              </div>
              <div className="bg-gradient-to-br from-[#FFF9E6] to-[#FFE8A3] rounded-[12px] p-[12px] text-center border border-[#FFC219]/20">
                <div className="flex justify-center mb-[5px]">
                  <Clock className="size-[20px] text-[#FFC219]" />
                </div>
                <p className="font-['Poppins:Bold',sans-serif] text-[18px] text-black">
                  15min
                </p>
                <p className="font-['Poppins:Regular',sans-serif] text-[10px] text-[#666]">
                  Préparation
                </p>
              </div>
            </div>
          </div>

          {/* Quick actions banner */}
          <div className="w-full max-w-[340px] px-[20px]">
            <div className="bg-gradient-to-r from-[#FFC219] to-[#FFD145] rounded-[15px] p-[20px] shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-[100px] h-[100px] bg-white opacity-10 rounded-full -mr-[50px] -mt-[50px]" />
              <div className="absolute bottom-0 left-0 w-[80px] h-[80px] bg-white opacity-10 rounded-full -ml-[40px] -mb-[40px]" />
              <div className="relative z-10">
                <div className="flex items-center gap-[10px] mb-[10px]">
                  <Sparkles className="size-[24px] text-white" />
                  <p className="font-['Poppins:Bold',sans-serif] text-[16px] text-white">
                    Offre Spéciale
                  </p>
                </div>
                <p className="font-['Poppins:Regular',sans-serif] text-[13px] text-white mb-[12px]">
                  Utilisez le code{" "}
                  <span className="font-['Poppins:Bold',sans-serif]">
                    GALETTE10
                  </span>{" "}
                  pour -10% sur votre première commande !
                </p>
                <Link
                  to="/menu"
                  className="inline-flex items-center gap-[8px] bg-white text-[#FFC219] px-[15px] py-[8px] rounded-[8px] font-['Poppins:Medium',sans-serif] text-[13px] shadow-md hover:shadow-lg transition-all"
                >
                  Commander maintenant
                  <ChevronRight className="size-[16px]" />
                </Link>
              </div>
            </div>
          </div>

          {/* Popular dishes */}
          <div className="content-stretch flex flex-col items-start px-[20px] relative shrink-0 w-full">
            <div className="flex items-center justify-between w-full max-w-[340px] mb-[15px]">
              <p className="font-['Poppins:Medium',sans-serif] leading-[normal] not-italic text-[20px] text-black tracking-[1px]">
                Les plus populaires
              </p>
              <Link
                to="/menu"
                className="text-[#FFC219] font-['Poppins:Regular',sans-serif] text-[13px] flex items-center gap-[5px] hover:text-[#FFD145]"
              >
                Voir tout
                <ChevronRight className="size-[16px]" />
              </Link>
            </div>
            <div className="space-y-[12px] w-full max-w-[340px]">
              {popularDishes.map((dish) => (
                <Link
                  key={dish.id}
                  to="/menu"
                  className="bg-white flex items-center gap-[15px] p-[12px] rounded-[12px] shadow-[0px_2px_8px_0px_rgba(0,0,0,0.1)] hover:shadow-[0px_4px_12px_0px_rgba(0,0,0,0.15)] transition-all border border-transparent hover:border-[#FFC219]"
                >
                  <div className="bg-gradient-to-br from-[#FFF9E6] to-[#FFE8A3] rounded-[10px] size-[60px] flex items-center justify-center">
                    <ShoppingBag className="size-[28px] text-[#FFC219]" />
                  </div>
                  <div className="flex-1">
                    <p className="font-['Poppins:Medium',sans-serif] text-[14px] text-black">
                      {dish.name}
                    </p>
                    <div className="flex items-center gap-[8px] mt-[3px]">
                      <div className="flex items-center gap-[3px]">
                        <Star className="size-[12px] text-[#FFC219] fill-[#FFC219]" />
                        <span className="font-['Poppins:Regular',sans-serif] text-[11px] text-[#666]">
                          {dish.rating}
                        </span>
                      </div>
                      <span className="text-[#CCC]">•</span>
                      <span className="font-['Poppins:Regular',sans-serif] text-[11px] text-[#666]">
                        {dish.sales} vendues
                      </span>
                    </div>
                  </div>
                  <p className="font-['Poppins:Bold',sans-serif] text-[16px] text-[#FFC219]">
                    {dish.price}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* Delivery options */}
          <div className="content-stretch flex flex-col items-start px-[20px] relative shrink-0 w-full">
            <p className="font-['Poppins:Medium',sans-serif] leading-[normal] not-italic text-[20px] text-black tracking-[1px] mb-[15px]">
              Nos services
            </p>
            <div className="grid grid-cols-2 gap-[12px] w-full max-w-[340px]">
              <div className="bg-white rounded-[12px] p-[15px] shadow-[0px_2px_8px_0px_rgba(0,0,0,0.1)] text-center">
                <div className="bg-[#FFF9E6] rounded-full p-[12px] inline-flex mb-[10px]">
                  <Truck className="size-[24px] text-[#FFC219]" />
                </div>
                <p className="font-['Poppins:Medium',sans-serif] text-[13px] text-black mb-[3px]">
                  Livraison
                </p>
                <p className="font-['Poppins:Regular',sans-serif] text-[11px] text-[#666]">
                  À partir de 3€
                </p>
              </div>
              <div className="bg-white rounded-[12px] p-[15px] shadow-[0px_2px_8px_0px_rgba(0,0,0,0.1)] text-center">
                <div className="bg-[#FFF9E6] rounded-full p-[12px] inline-flex mb-[10px]">
                  <div className="text-[24px]">🚁</div>
                </div>
                <p className="font-['Poppins:Medium',sans-serif] text-[13px] text-black mb-[3px]">
                  Drone
                </p>
                <p className="font-['Poppins:Regular',sans-serif] text-[11px] text-[#666]">
                  En 10 minutes
                </p>
              </div>
              <div className="bg-white rounded-[12px] p-[15px] shadow-[0px_2px_8px_0px_rgba(0,0,0,0.1)] text-center">
                <div className="bg-[#FFF9E6] rounded-full p-[12px] inline-flex mb-[10px]">
                  <Clock className="size-[24px] text-[#FFC219]" />
                </div>
                <p className="font-['Poppins:Medium',sans-serif] text-[13px] text-black mb-[3px]">
                  À emporter
                </p>
                <p className="font-['Poppins:Regular',sans-serif] text-[11px] text-[#666]">
                  Prêt en 15 min
                </p>
              </div>
              <div className="bg-white rounded-[12px] p-[15px] shadow-[0px_2px_8px_0px_rgba(0,0,0,0.1)] text-center">
                <div className="bg-[#FFF9E6] rounded-full p-[12px] inline-flex mb-[10px]">
                  <MapPin className="size-[24px] text-[#FFC219]" />
                </div>
                <p className="font-['Poppins:Medium',sans-serif] text-[13px] text-black mb-[3px]">
                  Sur place
                </p>
                <p className="font-['Poppins:Regular',sans-serif] text-[11px] text-[#666]">
                  Service à table
                </p>
              </div>
            </div>
          </div>

          {/* Promotions */}
          <div className="content-stretch flex flex-col items-start px-[20px] relative shrink-0 w-full">
            <p className="font-['Poppins:Medium',sans-serif] leading-[normal] not-italic text-[20px] text-black tracking-[1px] mb-[15px]">
              Promotions
            </p>
            <div className="content-stretch flex gap-[10px] items-center justify-start overflow-x-auto relative shrink-0 w-full max-w-[340px] pb-[5px]">
              <div className="bg-white content-stretch flex flex-col gap-[5px] items-center justify-center overflow-clip p-[15px] relative rounded-[12px] shadow-[0px_2px_8px_0px_rgba(0,0,0,0.1)] shrink-0 min-w-[110px]">
                <div className="relative shrink-0 size-[45px]">
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <img
                      alt=""
                      className="absolute left-[-22%] max-w-none size-[144%] top-[-22%]"
                      src={imgMdiGift}
                    />
                  </div>
                </div>
                <p className="font-['Poppins:Medium',sans-serif] leading-[normal] not-italic text-[11px] text-black text-center tracking-[0.5px] whitespace-pre-wrap">
                  La Complète Royal fait un carton !
                </p>
              </div>
              <div className="bg-white content-stretch flex flex-col gap-[5px] items-center justify-center overflow-clip p-[15px] relative rounded-[12px] shadow-[0px_2px_8px_0px_rgba(0,0,0,0.1)] shrink-0 min-w-[120px]">
                <div className="relative shrink-0 size-[45px]">
                  <svg
                    className="absolute block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 45 45"
                  >
                    <path d={svgPaths.pc811f80} fill="#FFC219" />
                  </svg>
                </div>
                <div className="font-['Poppins:Medium',sans-serif] leading-[normal] not-italic text-[11px] text-black text-center tracking-[0.5px] whitespace-pre-wrap">
                  <p className="mb-0">Offre de fidélité</p>
                  <p>2 achetées = 3ème offerte</p>
                </div>
              </div>
              <div className="bg-white content-stretch flex flex-col gap-[5px] items-center justify-center overflow-clip p-[15px] relative rounded-[12px] shadow-[0px_2px_8px_0px_rgba(0,0,0,0.1)] shrink-0 min-w-[110px]">
                <div className="relative shrink-0 size-[40px]">
                  <svg
                    className="absolute block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 40 40"
                  >
                    <path
                      clipRule="evenodd"
                      d={svgPaths.p36324f00}
                      fill="#FFC219"
                      fillRule="evenodd"
                    />
                  </svg>
                </div>
                <p className="font-['Poppins:Medium',sans-serif] leading-[normal] not-italic text-[11px] text-black text-center tracking-[0.5px] whitespace-pre-wrap">
                  Carte promo = Réductions !
                </p>
              </div>
            </div>
          </div>

          {/* Testimonials */}
          <div className="content-stretch flex flex-col items-start px-[20px] relative shrink-0 w-full">
            <p className="font-['Poppins:Medium',sans-serif] leading-[normal] not-italic text-[20px] text-black tracking-[1px] mb-[15px]">
              Ils nous font confiance
            </p>
            <div className="space-y-[12px] w-full max-w-[340px]">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="bg-white rounded-[12px] p-[15px] shadow-[0px_2px_8px_0px_rgba(0,0,0,0.1)]"
                >
                  <div className="flex items-center justify-between mb-[8px]">
                    <p className="font-['Poppins:Medium',sans-serif] text-[13px] text-black">
                      {testimonial.name}
                    </p>
                    <div className="flex items-center gap-[3px]">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="size-[12px] text-[#FFC219] fill-[#FFC219]"
                        />
                      ))}
                    </div>
                  </div>
                  <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#666] mb-[5px]">
                    {testimonial.text}
                  </p>
                  <p className="font-['Poppins:Regular',sans-serif] text-[10px] text-[#999]">
                    {testimonial.date}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Our expertise */}
          <div className="px-[20px] w-full">
            <div className="bg-white content-stretch flex flex-col items-start overflow-clip p-[20px] relative rounded-[12px] shadow-[0px_2px_8px_0px_rgba(0,0,0,0.1)] shrink-0 w-full max-w-[340px]">
              <div className="content-stretch flex gap-[10px] items-center justify-center overflow-clip py-[8px] relative shrink-0">
                <div className="relative shrink-0 size-[35px]">
                  <svg
                    className="absolute block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 35 35"
                  >
                    <path d={svgPaths.p2c690c80} fill="#FFC219" />
                  </svg>
                </div>
                <p className="font-['Poppins:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[15px] text-black text-center tracking-[0.75px]">
                  Notre savoir-faire
                </p>
              </div>
              <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12px] text-black tracking-[0.6px] w-full whitespace-pre-wrap">
                Une pâte au blé noir 100% breton, de l'eau, du sel de Guérande
                et... un tour de main secret. Tournées à la demande sur nos
                billigs, nos galettes vous garantissent ce croustillant (le
                fameux "kraz") que seule la tradition peut offrir.
              </p>
            </div>
          </div>

          {/* CTA Button */}
          <div className="px-[20px] w-full mb-[10px]">
            <Link
              to="/menu"
              className="flex items-center justify-center gap-[10px] bg-[#FFC219] hover:bg-[#FFD145] py-[15px] rounded-[12px] font-['Poppins:Medium',sans-serif] text-[16px] text-white shadow-lg hover:shadow-xl transition-all w-full max-w-[340px]"
            >
              <ShoppingBag className="size-[20px]" />
              <span>Découvrir notre menu</span>
            </Link>
          </div>
        </div>
        <BottomNav active="home" />
      </div>
      <div className="bg-black h-[5px] rounded-[100px] shrink-0 w-[134px]" />
    </div>
  );
}
