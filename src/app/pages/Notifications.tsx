import { useState } from 'react';
import { Link } from 'react-router';
import { ChevronLeft, Bell } from 'lucide-react';

export default function Notifications() {
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [pushNotifs, setPushNotifs] = useState(true);
  const [smsNotifs, setSmsNotifs] = useState(false);
  const [promoNotifs, setPromoNotifs] = useState(true);
  const [orderNotifs, setOrderNotifs] = useState(true);

  return (
    <div className="bg-white content-stretch flex flex-col gap-[10px] items-center justify-center overflow-clip py-[10px] relative size-full">
      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px overflow-clip relative w-full">
        {/* Header */}
        <div className="relative shrink-0 w-full border-b border-[rgba(0,0,0,0.15)]">
          <div className="content-stretch flex items-center justify-between px-[20px] py-[15px] relative w-full">
            <Link to="/account" className="cursor-pointer">
              <ChevronLeft className="size-[24px] text-black" />
            </Link>
            <p className="font-['Poppins:Medium',sans-serif] leading-[normal] not-italic text-[18px] text-black">Notifications</p>
            <div className="w-[24px]" />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto w-full px-[20px] py-[20px] space-y-[25px]">
          {/* Notification channels */}
          <div className="space-y-[15px]">
            <p className="font-['Poppins:Medium',sans-serif] text-[16px] text-black">
              Canaux de notification
            </p>

            <div className="space-y-[12px]">
              <div className="flex items-center justify-between p-[15px] bg-white border border-[#E5E5E5] rounded-[10px]">
                <div className="flex items-center gap-[12px]">
                  <Bell className="size-[20px] text-[#666]" />
                  <div>
                    <p className="font-['Poppins:Medium',sans-serif] text-[14px] text-black">
                      Notifications push
                    </p>
                    <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#666]">
                      Sur votre appareil
                    </p>
                  </div>
                </div>
                <label className="relative inline-block w-[50px] h-[26px]">
                  <input
                    type="checkbox"
                    checked={pushNotifs}
                    onChange={(e) => setPushNotifs(e.target.checked)}
                    className="opacity-0 w-0 h-0 peer"
                  />
                  <span className="absolute cursor-pointer inset-0 bg-[#ccc] rounded-[26px] transition-all peer-checked:bg-[#FFC219] before:absolute before:content-[''] before:h-[20px] before:w-[20px] before:left-[3px] before:bottom-[3px] before:bg-white before:rounded-full before:transition-all peer-checked:before:translate-x-[24px]"></span>
                </label>
              </div>

              <div className="flex items-center justify-between p-[15px] bg-white border border-[#E5E5E5] rounded-[10px]">
                <div className="flex items-center gap-[12px]">
                  <Bell className="size-[20px] text-[#666]" />
                  <div>
                    <p className="font-['Poppins:Medium',sans-serif] text-[14px] text-black">
                      Email
                    </p>
                    <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#666]">
                      Par email
                    </p>
                  </div>
                </div>
                <label className="relative inline-block w-[50px] h-[26px]">
                  <input
                    type="checkbox"
                    checked={emailNotifs}
                    onChange={(e) => setEmailNotifs(e.target.checked)}
                    className="opacity-0 w-0 h-0 peer"
                  />
                  <span className="absolute cursor-pointer inset-0 bg-[#ccc] rounded-[26px] transition-all peer-checked:bg-[#FFC219] before:absolute before:content-[''] before:h-[20px] before:w-[20px] before:left-[3px] before:bottom-[3px] before:bg-white before:rounded-full before:transition-all peer-checked:before:translate-x-[24px]"></span>
                </label>
              </div>

              <div className="flex items-center justify-between p-[15px] bg-white border border-[#E5E5E5] rounded-[10px]">
                <div className="flex items-center gap-[12px]">
                  <Bell className="size-[20px] text-[#666]" />
                  <div>
                    <p className="font-['Poppins:Medium',sans-serif] text-[14px] text-black">
                      SMS
                    </p>
                    <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#666]">
                      Par message texte
                    </p>
                  </div>
                </div>
                <label className="relative inline-block w-[50px] h-[26px]">
                  <input
                    type="checkbox"
                    checked={smsNotifs}
                    onChange={(e) => setSmsNotifs(e.target.checked)}
                    className="opacity-0 w-0 h-0 peer"
                  />
                  <span className="absolute cursor-pointer inset-0 bg-[#ccc] rounded-[26px] transition-all peer-checked:bg-[#FFC219] before:absolute before:content-[''] before:h-[20px] before:w-[20px] before:left-[3px] before:bottom-[3px] before:bg-white before:rounded-full before:transition-all peer-checked:before:translate-x-[24px]"></span>
                </label>
              </div>
            </div>
          </div>

          {/* Notification types */}
          <div className="space-y-[15px]">
            <p className="font-['Poppins:Medium',sans-serif] text-[16px] text-black">
              Types de notifications
            </p>

            <div className="space-y-[12px]">
              <div className="flex items-center justify-between p-[15px] bg-white border border-[#E5E5E5] rounded-[10px]">
                <div>
                  <p className="font-['Poppins:Medium',sans-serif] text-[14px] text-black">
                    Mises à jour de commande
                  </p>
                  <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#666]">
                    État de préparation et livraison
                  </p>
                </div>
                <label className="relative inline-block w-[50px] h-[26px]">
                  <input
                    type="checkbox"
                    checked={orderNotifs}
                    onChange={(e) => setOrderNotifs(e.target.checked)}
                    className="opacity-0 w-0 h-0 peer"
                  />
                  <span className="absolute cursor-pointer inset-0 bg-[#ccc] rounded-[26px] transition-all peer-checked:bg-[#FFC219] before:absolute before:content-[''] before:h-[20px] before:w-[20px] before:left-[3px] before:bottom-[3px] before:bg-white before:rounded-full before:transition-all peer-checked:before:translate-x-[24px]"></span>
                </label>
              </div>

              <div className="flex items-center justify-between p-[15px] bg-white border border-[#E5E5E5] rounded-[10px]">
                <div>
                  <p className="font-['Poppins:Medium',sans-serif] text-[14px] text-black">
                    Promotions et offres
                  </p>
                  <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#666]">
                    Nouvelles galettes et réductions
                  </p>
                </div>
                <label className="relative inline-block w-[50px] h-[26px]">
                  <input
                    type="checkbox"
                    checked={promoNotifs}
                    onChange={(e) => setPromoNotifs(e.target.checked)}
                    className="opacity-0 w-0 h-0 peer"
                  />
                  <span className="absolute cursor-pointer inset-0 bg-[#ccc] rounded-[26px] transition-all peer-checked:bg-[#FFC219] before:absolute before:content-[''] before:h-[20px] before:w-[20px] before:left-[3px] before:bottom-[3px] before:bg-white before:rounded-full before:transition-all peer-checked:before:translate-x-[24px]"></span>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-black h-[5px] rounded-[100px] shrink-0 w-[134px]" />
    </div>
  );
}
