import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { ChevronLeft, ShoppingBag, MapPin, Truck, Edit2 } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const navigate = useNavigate();
  const { items, total } = useCart();
  const [deliveryMode] = useState("pickup"); // En production, récupérer depuis un contexte
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [discount, setDiscount] = useState(0);

  const deliveryFee =
    deliveryMode === "delivery" ? 3.0 : deliveryMode === "drone" ? 5.0 : 0;
  const subtotal = total;
  const finalTotal = subtotal + deliveryFee - discount;

  const handleApplyPromo = () => {
    if (promoCode.toUpperCase() === "GALETTE10") {
      setDiscount(subtotal * 0.1);
      setPromoApplied(true);
    } else {
      alert("Code promo invalide");
    }
  };

  const handleContinue = () => {
    if (items.length === 0) {
      alert("Votre panier est vide");
      return;
    }
    navigate("/payment-checkout");
  };

  return (
    <div className="bg-white content-stretch flex flex-col gap-[10px] items-center justify-center overflow-clip py-[10px] relative size-full">
      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px overflow-clip relative w-full">
        {/* Header */}
        <div className="relative shrink-0 w-full border-b border-[rgba(0,0,0,0.15)]">
          <div className="content-stretch flex items-center justify-between px-[20px] py-[15px] relative w-full">
            <Link to="/delivery" className="cursor-pointer">
              <ChevronLeft className="size-[24px] text-black" />
            </Link>
            <p className="font-['Poppins:Medium',sans-serif] leading-[normal] not-italic text-[18px] text-black">
              Récapitulatif
            </p>
            <div className="w-[24px]" />
          </div>
        </div>

        {/* Progress indicator */}
        <div className="relative shrink-0 w-full px-[20px] py-[20px]">
          <div className="flex items-center justify-center gap-[10px]">
            <div className="bg-[#ffc219] content-stretch flex items-center justify-center rounded-[50px] size-[30px]">
              <p className="font-['IBM_Plex_Sans:Regular',sans-serif] leading-[normal] not-italic text-[13px] text-white">
                1
              </p>
            </div>
            <div className="bg-[#ffc219] h-[5px] w-[63px]" />
            <div className="bg-[#ffc219] content-stretch flex items-center justify-center rounded-[50px] size-[30px]">
              <p className="font-['IBM_Plex_Sans:Regular',sans-serif] leading-[normal] not-italic text-[13px] text-white">
                2
              </p>
            </div>
            <div className="bg-[#ffc219] h-[5px] w-[63px]" />
            <div className="bg-[#ffc219] content-stretch flex items-center justify-center rounded-[50px] size-[30px]">
              <p className="font-['IBM_Plex_Sans:Regular',sans-serif] leading-[normal] not-italic text-[13px] text-white">
                3
              </p>
            </div>
            <div className="bg-[#c5c5c5] h-[5px] w-[63px]" />
            <div className="bg-[#c5c5c5] content-stretch flex items-center justify-center rounded-[50px] size-[30px]">
              <p className="font-['IBM_Plex_Sans:Regular',sans-serif] leading-[normal] not-italic text-[13px] text-black">
                4
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto w-full px-[20px] pb-[20px] space-y-[20px]">
          {/* Order Summary */}
          <div className="space-y-[15px]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-[10px]">
                <ShoppingBag className="size-[20px] text-[#FFC219]" />
                <p className="font-['Poppins:Medium',sans-serif] text-[16px] text-black">
                  Ma commande
                </p>
              </div>
              <Link
                to="/cart"
                className="flex items-center gap-[5px] text-[#FFC219] hover:text-[#FFD145]"
              >
                <Edit2 className="size-[16px]" />
                <span className="font-['Poppins:Regular',sans-serif] text-[13px]">
                  Modifier
                </span>
              </Link>
            </div>

            {/* Order Items */}
            <div className="bg-[#F8F8F8] rounded-[10px] p-[15px] space-y-[12px]">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between items-start">
                  <div className="flex-1">
                    <p className="font-['Poppins:Medium',sans-serif] text-[14px] text-black">
                      {item.name}
                    </p>
                    <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#666]">
                      Quantité: {item.quantity}
                    </p>
                  </div>
                  <p className="font-['Poppins:Medium',sans-serif] text-[14px] text-black">
                    {(item.price * item.quantity).toFixed(2)}€
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Delivery Info */}
          <div className="space-y-[15px]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-[10px]">
                <MapPin className="size-[20px] text-[#FFC219]" />
                <p className="font-['Poppins:Medium',sans-serif] text-[16px] text-black">
                  Mode de livraison
                </p>
              </div>
              <Link
                to="/delivery"
                className="flex items-center gap-[5px] text-[#FFC219] hover:text-[#FFD145]"
              >
                <Edit2 className="size-[16px]" />
                <span className="font-['Poppins:Regular',sans-serif] text-[13px]">
                  Modifier
                </span>
              </Link>
            </div>

            <div className="bg-[#F8F8F8] rounded-[10px] p-[15px]">
              <div className="flex items-center gap-[12px]">
                <div className="bg-[#FFC219] rounded-full p-[8px]">
                  <Truck className="size-[20px] text-white" />
                </div>
                <div>
                  <p className="font-['Poppins:Medium',sans-serif] text-[14px] text-black">
                    {deliveryMode === "pickup"
                      ? "À emporter"
                      : deliveryMode === "dine-in"
                        ? "Sur place"
                        : deliveryMode === "drone"
                          ? "Livraison par Drone 🚁"
                          : "Livraison"}
                  </p>
                  <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#666]">
                    12 Place au Beurre, 53000 Laval
                  </p>
                  <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#666]">
                    Prêt dans 15-20 minutes
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Promo Code */}
          <div className="space-y-[12px]">
            <p className="font-['Poppins:Medium',sans-serif] text-[16px] text-black">
              Code promo
            </p>
            <div className="flex gap-[10px]">
              <input
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                placeholder="Entrez votre code"
                disabled={promoApplied}
                className="flex-1 px-[15px] py-[12px] border-[1.5px] border-[#E5E5E5] rounded-[8px] font-['Poppins:Regular',sans-serif] text-[14px] focus:outline-none focus:border-[#FFC219] transition-colors disabled:bg-[#F5F5F5]"
              />
              <button
                onClick={handleApplyPromo}
                disabled={promoApplied || !promoCode}
                className="px-[20px] py-[12px] bg-[#FFC219] hover:bg-[#FFD145] text-white rounded-[8px] font-['Poppins:Medium',sans-serif] text-[14px] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {promoApplied ? "✓ Appliqué" : "Appliquer"}
              </button>
            </div>
            {promoApplied && (
              <div className="bg-[#E8F9E8] border border-[#52FB1E] rounded-[8px] p-[10px]">
                <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#2A7E2A]">
                  ✓ Code promo appliqué avec succès !
                </p>
              </div>
            )}
          </div>

          {/* Price Summary */}
          <div className="bg-[#FFF9E6] border-2 border-[#FFC219] rounded-[12px] p-[20px] space-y-[12px]">
            <div className="flex justify-between items-center">
              <p className="font-['Poppins:Regular',sans-serif] text-[14px] text-black">
                Sous-total
              </p>
              <p className="font-['Poppins:Medium',sans-serif] text-[14px] text-black">
                {subtotal.toFixed(2)}€
              </p>
            </div>

            {deliveryFee > 0 && (
              <div className="flex justify-between items-center">
                <p className="font-['Poppins:Regular',sans-serif] text-[14px] text-black">
                  Frais de livraison
                </p>
                <p className="font-['Poppins:Medium',sans-serif] text-[14px] text-black">
                  {deliveryFee.toFixed(2)}€
                </p>
              </div>
            )}

            {discount > 0 && (
              <div className="flex justify-between items-center">
                <p className="font-['Poppins:Regular',sans-serif] text-[14px] text-[#52FB1E]">
                  Réduction (-10%)
                </p>
                <p className="font-['Poppins:Medium',sans-serif] text-[14px] text-[#52FB1E]">
                  -{discount.toFixed(2)}€
                </p>
              </div>
            )}

            <div className="border-t border-[#FFC219] pt-[12px]">
              <div className="flex justify-between items-center">
                <p className="font-['Poppins:Bold',sans-serif] text-[18px] text-black">
                  Total
                </p>
                <p className="font-['Poppins:Bold',sans-serif] text-[24px] text-[#FFC219]">
                  {finalTotal.toFixed(2)}€
                </p>
              </div>
            </div>
          </div>

          {/* Info message */}
          <div className="bg-[#F0F0F0] rounded-[8px] p-[12px]">
            <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#666] text-center">
              💳 Vous serez redirigé vers la page de paiement sécurisé
            </p>
          </div>
        </div>

        {/* Continue button */}
        <div className="relative shrink-0 w-full px-[20px] pb-[20px] pt-[10px] border-t border-[rgba(0,0,0,0.1)]">
          <button
            onClick={handleContinue}
            className="w-full bg-[#FFC219] hover:bg-[#FFD145] py-[15px] rounded-[10px] font-['Poppins:Medium',sans-serif] text-[16px] text-white shadow-md transition-colors"
          >
            Procéder au paiement
          </button>
        </div>
      </div>
      <div className="bg-black h-[5px] rounded-[100px] shrink-0 w-[134px]" />
    </div>
  );
}
