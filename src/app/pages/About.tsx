import { Link } from 'react-router';
import { ChevronLeft, Heart, Award, Users } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[10px] items-center justify-center overflow-clip py-[10px] relative size-full">
      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px overflow-clip relative w-full">
        {/* Header */}
        <div className="relative shrink-0 w-full border-b border-[rgba(0,0,0,0.15)]">
          <div className="content-stretch flex items-center justify-between px-[20px] py-[15px] relative w-full">
            <Link to="/account" className="cursor-pointer">
              <ChevronLeft className="size-[24px] text-black" />
            </Link>
            <p className="font-['Poppins:Medium',sans-serif] leading-[normal] not-italic text-[18px] text-black">À propos</p>
            <div className="w-[24px]" />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto w-full px-[20px] py-[20px] space-y-[25px]">
          {/* Logo section */}
          <div className="flex flex-col items-center gap-[15px]">
            <div className="text-[60px]">🥞</div>
            <div className="text-center">
              <p className="font-['Poppins:Bold',sans-serif] text-[24px] text-black">
                Click & Galette
              </p>
              <p className="font-['Poppins:Regular',sans-serif] text-[14px] text-[#666]">
                Version 1.0.0
              </p>
            </div>
          </div>

          {/* Story */}
          <div className="space-y-[15px]">
            <div className="flex items-center gap-[10px]">
              <Heart className="size-[20px] text-[#FFC219]" />
              <p className="font-['Poppins:Medium',sans-serif] text-[16px] text-black">
                Notre histoire
              </p>
            </div>
            <p className="font-['Poppins:Regular',sans-serif] text-[14px] text-[#666] leading-relaxed">
              Depuis 1995, Click & Galette perpétue la tradition bretonne de la galette authentique. 
              Chaque galette est préparée avec amour selon des recettes transmises de génération en génération. 
              Notre farine de blé noir 100% bretonne et notre sel de Guérande garantissent ce goût unique 
              que nos clients adorent.
            </p>
          </div>

          {/* Values */}
          <div className="space-y-[15px]">
            <div className="flex items-center gap-[10px]">
              <Award className="size-[20px] text-[#FFC219]" />
              <p className="font-['Poppins:Medium',sans-serif] text-[16px] text-black">
                Nos valeurs
              </p>
            </div>
            <div className="space-y-[12px]">
              <div className="bg-[#FFF9E6] rounded-[10px] p-[15px]">
                <p className="font-['Poppins:Medium',sans-serif] text-[14px] text-black mb-[5px]">
                  🌾 Authenticité
                </p>
                <p className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#666]">
                  Des produits 100% bretons et de qualité
                </p>
              </div>
              <div className="bg-[#FFF9E6] rounded-[10px] p-[15px]">
                <p className="font-['Poppins:Medium',sans-serif] text-[14px] text-black mb-[5px]">
                  ♻️ Engagement local
                </p>
                <p className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#666]">
                  Nous travaillons avec des producteurs locaux
                </p>
              </div>
              <div className="bg-[#FFF9E6] rounded-[10px] p-[15px]">
                <p className="font-['Poppins:Medium',sans-serif] text-[14px] text-black mb-[5px]">
                  ❤️ Passion
                </p>
                <p className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#666]">
                  Chaque galette est préparée avec soin
                </p>
              </div>
            </div>
          </div>

          {/* Team */}
          <div className="space-y-[15px]">
            <div className="flex items-center gap-[10px]">
              <Users className="size-[20px] text-[#FFC219]" />
              <p className="font-['Poppins:Medium',sans-serif] text-[16px] text-black">
                Notre équipe
              </p>
            </div>
            <p className="font-['Poppins:Regular',sans-serif] text-[14px] text-[#666] leading-relaxed">
              Une équipe de passionnés dédiée à vous offrir la meilleure expérience gustative. 
              Nos galettiers diplômés et notre personnel accueillant sont là pour vous servir avec le sourire.
            </p>
          </div>

          {/* Legal */}
          <div className="border-t border-[#E5E5E5] pt-[20px] space-y-[10px]">
            <Link to="#" className="block font-['Poppins:Regular',sans-serif] text-[13px] text-[#0071ce] underline">
              Conditions d'utilisation
            </Link>
            <Link to="#" className="block font-['Poppins:Regular',sans-serif] text-[13px] text-[#0071ce] underline">
              Politique de confidentialité
            </Link>
            <Link to="#" className="block font-['Poppins:Regular',sans-serif] text-[13px] text-[#0071ce] underline">
              Mentions légales
            </Link>
          </div>

          <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#999] text-center pt-[10px]">
            © 2026 Click & Galette. Tous droits réservés.
          </p>
        </div>
      </div>
      <div className="bg-black h-[5px] rounded-[100px] shrink-0 w-[134px]" />
    </div>
  );
}
