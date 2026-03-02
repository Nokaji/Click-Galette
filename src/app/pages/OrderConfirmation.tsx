import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { CheckCircle2, Package, MapPin, Clock } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function OrderConfirmation() {
  const navigate = useNavigate();
  const { items, total, clearCart } = useCart();
  const [orderNumber] = useState(() =>
    Math.floor(100000 + Math.random() * 900000),
  );

  useEffect(() => {
    // If no items in cart, redirect to menu
    if (items.length === 0) {
      navigate("/menu");
    }
  }, [items, navigate]);

  const handleNewOrder = () => {
    clearCart();
    navigate("/menu");
  };

  const orderNumberToTrack = orderNumber.toString();

  return (
    <div className="bg-white content-stretch flex flex-col gap-[10px] items-center justify-center overflow-clip py-[10px] relative size-full">
      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px overflow-clip relative w-full">
        {/* Header */}
        <div className="relative shrink-0 w-full border-b border-[rgba(0,0,0,0.15)]">
          <div className="content-stretch flex items-center justify-between px-[20px] py-[15px] relative w-full">
            <div className="w-[24px]" />
            <p className="font-['Poppins:Medium',sans-serif] leading-[normal] not-italic text-[18px] text-black">
              Confirmation
            </p>
            <div className="w-[24px]" />
          </div>
        </div>

        {/* Success Content */}
        <div className="flex-1 overflow-y-auto w-full px-[20px] py-[30px] flex flex-col items-center justify-center space-y-[30px]">
          {/* Success Icon */}
          <div className="flex flex-col items-center space-y-[15px]">
            <div className="bg-[#52FB1E] bg-opacity-20 rounded-full p-[20px]">
              <CheckCircle2 className="size-[60px] text-[#52FB1E]" />
            </div>
            <div className="text-center space-y-[5px]">
              <p className="font-['Poppins:Bold',sans-serif] text-[24px] text-black">
                Commande validée !
              </p>
              <p className="font-['Poppins:Regular',sans-serif] text-[14px] text-[#666]">
                Votre commande a été passée avec succès
              </p>
            </div>
          </div>

          {/* Order Number */}
          <div className="bg-[#FFF9E6] border-2 border-[#FFC219] rounded-[15px] p-[20px] w-full text-center space-y-[8px]">
            <p className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#666]">
              Numéro de commande
            </p>
            <p className="font-['Poppins:Bold',sans-serif] text-[28px] text-[#FFC219]">
              #{orderNumber}
            </p>
            <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#666]">
              Conservez ce numéro pour suivre votre commande
            </p>
          </div>

          {/* Order Details */}
          <div className="w-full space-y-[15px]">
            <div className="flex items-center gap-[12px] bg-[#F8F8F8] rounded-[10px] p-[15px]">
              <div className="bg-white rounded-full p-[10px]">
                <Package className="size-[20px] text-[#FFC219]" />
              </div>
              <div>
                <p className="font-['Poppins:Medium',sans-serif] text-[14px] text-black">
                  Articles
                </p>
                <p className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#666]">
                  {items.length} article{items.length > 1 ? "s" : ""}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-[12px] bg-[#F8F8F8] rounded-[10px] p-[15px]">
              <div className="bg-white rounded-full p-[10px]">
                <Clock className="size-[20px] text-[#FFC219]" />
              </div>
              <div>
                <p className="font-['Poppins:Medium',sans-serif] text-[14px] text-black">
                  Temps estimé
                </p>
                <p className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#666]">
                  Prêt dans 15-20 minutes
                </p>
              </div>
            </div>

            <div className="flex items-center gap-[12px] bg-[#F8F8F8] rounded-[10px] p-[15px]">
              <div className="bg-white rounded-full p-[10px]">
                <MapPin className="size-[20px] text-[#FFC219]" />
              </div>
              <div>
                <p className="font-['Poppins:Medium',sans-serif] text-[14px] text-black">
                  Lieu de retrait
                </p>
                <p className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#666]">
                  12 Place au Beurre, 29000 Laval
                </p>
              </div>
            </div>
          </div>

          {/* Total */}
          <div className="w-full border-t border-[#E5E5E5] pt-[15px]">
            <div className="flex justify-between items-center">
              <p className="font-['Poppins:Medium',sans-serif] text-[18px] text-black">
                Total payé
              </p>
              <p className="font-['Poppins:Bold',sans-serif] text-[24px] text-[#FFC219]">
                {total.toFixed(2)}€
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="relative shrink-0 w-full px-[20px] pb-[20px] space-y-[12px]">
          <Link
            to={`/order-tracking/${orderNumberToTrack}`}
            className="block w-full bg-[#FFC219] hover:bg-[#FFD145] py-[15px] rounded-[10px] font-['Poppins:Medium',sans-serif] text-[16px] text-white text-center shadow-md transition-colors"
          >
            Suivre ma commande
          </Link>

          <button
            onClick={handleNewOrder}
            className="w-full border-2 border-[#FFC219] bg-white hover:bg-[#FFF9E6] py-[15px] rounded-[10px] font-['Poppins:Medium',sans-serif] text-[16px] text-[#FFC219] text-center transition-colors"
          >
            Nouvelle commande
          </button>
        </div>
      </div>
      <div className="bg-black h-[5px] rounded-[100px] shrink-0 w-[134px]" />
    </div>
  );
}
