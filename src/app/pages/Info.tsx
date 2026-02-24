import { Link } from "react-router";
import { ChevronLeft, User, Mail, Phone, MapPin } from "lucide-react";

export default function Info() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[10px] items-center justify-center overflow-clip py-[10px] relative size-full">
      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px overflow-clip relative w-full">
        {/* Header */}
        <div className="relative shrink-0 w-full border-b border-[rgba(0,0,0,0.15)]">
          <div className="content-stretch flex items-center justify-between px-[20px] py-[15px] relative w-full">
            <Link to="/account" className="cursor-pointer">
              <ChevronLeft className="size-[24px] text-black" />
            </Link>
            <p className="font-['Poppins:Medium',sans-serif] leading-[normal] not-italic text-[18px] text-black">
              Mes informations
            </p>
            <div className="w-[24px]" />
          </div>
        </div>

        {/* Form */}
        <div className="flex-1 overflow-y-auto w-full px-[20px] py-[20px] space-y-[20px]">
          <div className="space-y-[15px]">
            <div>
              <label className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#666] mb-[8px] flex items-center gap-[8px]">
                <User className="size-[16px]" />
                Prénom
              </label>
              <input
                type="text"
                defaultValue="Jean-Pierre"
                className="w-full px-[15px] py-[12px] border-[1.5px] border-[#E5E5E5] rounded-[8px] font-['Poppins:Regular',sans-serif] text-[14px] focus:outline-none focus:border-[#FFC219]"
              />
            </div>

            <div>
              <label className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#666] mb-[8px] flex items-center gap-[8px]">
                <User className="size-[16px]" />
                Nom
              </label>
              <input
                type="text"
                defaultValue="Pkolda"
                className="w-full px-[15px] py-[12px] border-[1.5px] border-[#E5E5E5] rounded-[8px] font-['Poppins:Regular',sans-serif] text-[14px] focus:outline-none focus:border-[#FFC219]"
              />
            </div>

            <div>
              <label className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#666] mb-[8px] flex items-center gap-[8px]">
                <Mail className="size-[16px]" />
                Email
              </label>
              <input
                type="email"
                defaultValue="jeanpierre.pkolda@gmail.com"
                className="w-full px-[15px] py-[12px] border-[1.5px] border-[#E5E5E5] rounded-[8px] font-['Poppins:Regular',sans-serif] text-[14px] focus:outline-none focus:border-[#FFC219]"
              />
            </div>

            <div>
              <label className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#666] mb-[8px] flex items-center gap-[8px]">
                <Phone className="size-[16px]" />
                Téléphone
              </label>
              <input
                type="tel"
                defaultValue="06 12 34 56 78"
                className="w-full px-[15px] py-[12px] border-[1.5px] border-[#E5E5E5] rounded-[8px] font-['Poppins:Regular',sans-serif] text-[14px] focus:outline-none focus:border-[#FFC219]"
              />
            </div>

            <div>
              <label className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#666] mb-[8px] flex items-center gap-[8px]">
                <MapPin className="size-[16px]" />
                Adresse
              </label>
              <input
                type="text"
                defaultValue="12 Place au Beurre"
                className="w-full px-[15px] py-[12px] border-[1.5px] border-[#E5E5E5] rounded-[8px] font-['Poppins:Regular',sans-serif] text-[14px] focus:outline-none focus:border-[#FFC219]"
              />
            </div>

            <div className="flex gap-[12px]">
              <div className="flex-1">
                <label className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#666] mb-[8px] block">
                  Code postal
                </label>
                <input
                  type="text"
                  defaultValue="53000"
                  className="w-full px-[15px] py-[12px] border-[1.5px] border-[#E5E5E5] rounded-[8px] font-['Poppins:Regular',sans-serif] text-[14px] focus:outline-none focus:border-[#FFC219]"
                />
              </div>
              <div className="flex-[2]">
                <label className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#666] mb-[8px] block">
                  Ville
                </label>
                <input
                  type="text"
                  defaultValue="Laval"
                  className="w-full px-[15px] py-[12px] border-[1.5px] border-[#E5E5E5] rounded-[8px] font-['Poppins:Regular',sans-serif] text-[14px] focus:outline-none focus:border-[#FFC219]"
                />
              </div>
            </div>
          </div>

          <button className="w-full bg-[#FFC219] hover:bg-[#FFD145] py-[15px] rounded-[10px] font-['Poppins:Medium',sans-serif] text-[16px] text-white shadow-md transition-colors">
            Enregistrer les modifications
          </button>
        </div>
      </div>
      <div className="bg-black h-[5px] rounded-[100px] shrink-0 w-[134px]" />
    </div>
  );
}
