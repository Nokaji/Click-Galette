import { Link } from "react-router";
import { ChevronLeft, Gift, Star } from "lucide-react";

export default function Promo() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[10px] items-center justify-center overflow-clip py-[10px] relative size-full">
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start min-h-px min-w-px overflow-clip relative w-full">
        <div className="h-[30px] shrink-0 w-full" />
        {/* Header */}
        <div className="relative shrink-0 w-full border-b border-[rgba(0,0,0,0.15)]">
          <div className="content-stretch flex items-center justify-between px-[20px] py-[15px] relative w-full">
            <Link to="/account" className="cursor-pointer">
              <ChevronLeft className="size-[24px] text-black" />
            </Link>
            <p className="font-['Poppins:Medium',sans-serif] leading-[normal] not-italic text-[18px] text-black">
              Carte de promotion
            </p>
            <div className="w-[24px]" />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto w-full px-[20px] pt-[20px] pb-[10px] space-y-[20px]">
          {/* Loyalty card */}
          <div className="bg-gradient-to-b from-[#FFC219] to-[#FFD145] rounded-[15px] px-[25px] pt-[25px] pb-[20px] space-y-[20px]">
            <div className="flex justify-between items-center">
              <div>
                <p className="font-['Poppins:Bold',sans-serif] text-[20px] text-white">
                  Carte Fidélité
                </p>
                <p className="font-['Poppins:Regular',sans-serif] text-[13px] text-white opacity-90">
                  Jean-Pierre Pkolda
                </p>
              </div>
              <Star className="size-[40px] text-white" />
            </div>

            <div className="bg-[#FFFFFF] rounded-[10px] p-[15px]">
              <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-black mb-[10px]">
                Points accumulés
              </p>
              <p className="font-['Poppins:Bold',sans-serif] text-[32px] text-black">
                450 pts
              </p>
            </div>

            <div className="grid grid-cols-3 gap-[10px]">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
                <div
                  key={i}
                  className={`aspect-square rounded-[8px] flex items-center justify-center bg-[#FFFFFF]`}
                >
                  {i <= 7 ? (
                    <Gift className="size-[20px] text-[#FFC219]" />
                  ) : (
                    <div className="size-[20px]" />
                  )}
                </div>
              ))}
            </div>

            <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-white text-center">
              Plus que 3 galettes pour obtenir une galette gratuite ! 🎉
            </p>
          </div>

          {/* Available rewards */}
          <div className="space-y-[15px]">
            <p className="font-['Poppins:Medium',sans-serif] text-[16px] text-black">
              Récompenses disponibles
            </p>

            <div className="bg-white border border-[#E5E5E5] rounded-[10px] h-[89px] px-[16px] py-px flex items-center gap-[15px]">
              <div className="bg-[#FFF9E6] rounded-full p-[12px]">
                <Gift className="size-[24px] text-[#FFC219]" />
              </div>
              <div className="flex-1">
                <p className="font-['Poppins:Medium',sans-serif] text-[14px] text-black">
                  Galette gratuite
                </p>
                <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#666]">
                  Valable sur toutes les galettes
                </p>
              </div>
              <p className="font-['Poppins:Bold',sans-serif] text-[16px] text-[#FFC219]">
                500 pts
              </p>
            </div>

            <div className="bg-white border border-[#E5E5E5] rounded-[10px] h-[92px] px-[16px] py-px flex items-center gap-[15px]">
              <div className="bg-[#FFF9E6] rounded-full p-[12px]">
                <Gift className="size-[24px] text-[#FFC219]" />
              </div>
              <div className="flex-1">
                <p className="font-['Poppins:Medium',sans-serif] text-[14px] text-black">
                  -20% sur votre commande
                </p>
                <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#666]">
                  Valable 1 mois
                </p>
              </div>
              <p className="font-['Poppins:Bold',sans-serif] text-[16px] text-[#FFC219]">
                300 pts
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-black h-[5px] rounded-[100px] shrink-0 w-[134px]" />
    </div>
  );
}
