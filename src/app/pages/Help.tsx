import { Link } from "react-router";
import {
  ChevronLeft,
  HelpCircle,
  MessageCircle,
  Phone,
  Mail,
} from "lucide-react";

const faqItems = [
  {
    question: "Comment passer une commande ?",
    answer:
      "Parcourez notre menu, ajoutez des articles à votre panier, puis suivez les étapes pour choisir votre mode de récupération et finaliser votre commande.",
  },
  {
    question: "Quels sont les modes de paiement acceptés ?",
    answer:
      "Nous acceptons les cartes bancaires (Visa, Mastercard), PayPal et le paiement en espèces pour les commandes à emporter.",
  },
  {
    question: "Puis-je modifier ma commande ?",
    answer:
      "Vous pouvez modifier votre commande dans les 5 minutes suivant sa validation. Après ce délai, contactez-nous directement.",
  },
  {
    question: "Délai de livraison ?",
    answer:
      "Le délai moyen est de 20-30 minutes pour les livraisons et 15-20 minutes pour les commandes à emporter.",
  },
];

export default function Help() {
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
              Besoin d'aide
            </p>
            <div className="w-[24px]" />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto w-full px-[20px] py-[20px] space-y-[25px]">
          {/* Contact options */}
          <div className="space-y-[15px]">
            <p className="font-['Poppins:Medium',sans-serif] text-[16px] text-black">
              Nous contacter
            </p>

            <div className="grid grid-cols-2 gap-[12px]">
              <button className="bg-white border border-[#E5E5E5] rounded-[10px] p-[15px] flex flex-col items-center gap-[10px] hover:border-[#FFC219] transition-colors">
                <div className="bg-[#FFF9E6] rounded-full p-[12px]">
                  <Phone className="size-[24px] text-[#FFC219]" />
                </div>
                <p className="font-['Poppins:Medium',sans-serif] text-[13px] text-black">
                  Téléphone
                </p>
              </button>

              <button className="bg-white border border-[#E5E5E5] rounded-[10px] p-[15px] flex flex-col items-center gap-[10px] hover:border-[#FFC219] transition-colors">
                <div className="bg-[#FFF9E6] rounded-full p-[12px]">
                  <Mail className="size-[24px] text-[#FFC219]" />
                </div>
                <p className="font-['Poppins:Medium',sans-serif] text-[13px] text-black">
                  Email
                </p>
              </button>

              <button className="bg-white border border-[#E5E5E5] rounded-[10px] p-[15px] flex flex-col items-center gap-[10px] hover:border-[#FFC219] transition-colors col-span-2">
                <div className="bg-[#FFF9E6] rounded-full p-[12px]">
                  <MessageCircle className="size-[24px] text-[#FFC219]" />
                </div>
                <p className="font-['Poppins:Medium',sans-serif] text-[13px] text-black">
                  Chat en direct
                </p>
              </button>
            </div>
          </div>

          {/* FAQ */}
          <div className="space-y-[15px]">
            <p className="font-['Poppins:Medium',sans-serif] text-[16px] text-black">
              Questions fréquentes
            </p>

            <div className="space-y-[12px]">
              {faqItems.map((item, index) => (
                <details
                  key={index}
                  className="bg-white border border-[#E5E5E5] rounded-[10px] p-[15px] group"
                >
                  <summary className="flex items-center justify-between cursor-pointer list-none">
                    <p className="font-['Poppins:Medium',sans-serif] text-[14px] text-black pr-[10px]">
                      {item.question}
                    </p>
                    <HelpCircle className="size-[20px] text-[#666] shrink-0 group-open:rotate-180 transition-transform" />
                  </summary>
                  <p className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#666] mt-[12px] pt-[12px] border-t border-[#E5E5E5]">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>

          {/* Contact info */}
          <div className="bg-[#FFF9E6] border border-[#FFC219] rounded-[10px] p-[15px] space-y-[10px]">
            <p className="font-['Poppins:Medium',sans-serif] text-[14px] text-black">
              📍 Click & Galette Laval
            </p>
            <div className="space-y-[5px]">
              <p className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#666]">
                12 Place au Beurre, 53000 Laval
              </p>
              <p className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#666]">
                📞 02 98 12 34 56
              </p>
              <p className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#666]">
                ✉️ contact@clicketgalette.fr
              </p>
              <p className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#666]">
                🕒 Lun-Sam : 11h-22h | Dim : 11h-20h
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-black h-[5px] rounded-[100px] shrink-0 w-[134px]" />
    </div>
  );
}
