import { Link } from 'react-router';
import { ChevronLeft, CreditCard, Plus } from 'lucide-react';

const mockCards = [
  {
    id: '1',
    type: 'visa',
    last4: '4242',
    expiry: '12/25',
    isDefault: true,
  },
  {
    id: '2',
    type: 'mastercard',
    last4: '8888',
    expiry: '06/26',
    isDefault: false,
  },
];

export default function Payment() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[10px] items-center justify-center overflow-clip py-[10px] relative size-full">
      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px overflow-clip relative w-full">
        {/* Header */}
        <div className="relative shrink-0 w-full border-b border-[rgba(0,0,0,0.15)]">
          <div className="content-stretch flex items-center justify-between px-[20px] py-[15px] relative w-full">
            <Link to="/account" className="cursor-pointer">
              <ChevronLeft className="size-[24px] text-black" />
            </Link>
            <p className="font-['Poppins:Medium',sans-serif] leading-[normal] not-italic text-[18px] text-black">Moyens de paiement</p>
            <div className="w-[24px]" />
          </div>
        </div>

        {/* Cards list */}
        <div className="flex-1 overflow-y-auto w-full px-[20px] py-[20px] space-y-[15px]">
          {mockCards.map((card) => (
            <div key={card.id} className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-[15px] p-[20px] space-y-[20px] relative overflow-hidden">
              {/* Background decoration */}
              <div className="absolute top-0 right-0 w-[100px] h-[100px] bg-white opacity-5 rounded-full -mr-[50px] -mt-[50px]" />
              
              <div className="flex justify-between items-start relative z-10">
                <CreditCard className="size-[30px] text-[#FFC219]" />
                {card.isDefault && (
                  <span className="bg-[#FFC219] px-[10px] py-[4px] rounded-[20px] font-['Poppins:Medium',sans-serif] text-[11px] text-white">
                    Par défaut
                  </span>
                )}
              </div>

              <div className="space-y-[10px] relative z-10">
                <p className="font-['Poppins:Regular',sans-serif] text-[16px] text-white tracking-wider">
                  •••• •••• •••• {card.last4}
                </p>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-['Poppins:Regular',sans-serif] text-[10px] text-gray-400">
                      Expire le
                    </p>
                    <p className="font-['Poppins:Medium',sans-serif] text-[13px] text-white">
                      {card.expiry}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-['Poppins:Bold',sans-serif] text-[14px] text-white uppercase">
                      {card.type}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Add new card button */}
          <button className="w-full border-2 border-dashed border-[#E5E5E5] hover:border-[#FFC219] rounded-[15px] p-[20px] flex flex-col items-center justify-center gap-[10px] transition-colors">
            <div className="bg-[#F5F5F5] rounded-full p-[15px]">
              <Plus className="size-[24px] text-[#666]" />
            </div>
            <p className="font-['Poppins:Medium',sans-serif] text-[14px] text-[#666]">
              Ajouter une carte
            </p>
          </button>
        </div>
      </div>
      <div className="bg-black h-[5px] rounded-[100px] shrink-0 w-[134px]" />
    </div>
  );
}
