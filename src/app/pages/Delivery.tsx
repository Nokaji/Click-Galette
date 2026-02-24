import { useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  MapPin,
  Store,
  Truck,
  Package,
  ChevronLeft,
  Plane,
} from "lucide-react";

type DeliveryMode = "pickup" | "delivery" | "dine-in" | "drone";

export default function Delivery() {
  const navigate = useNavigate();
  const [selectedMode, setSelectedMode] = useState<DeliveryMode>("pickup");
  const [address, setAddress] = useState({
    street: "",
    city: "",
    postalCode: "",
    instructions: "",
  });

  const handleContinue = () => {
    if (
      (selectedMode === "delivery" || selectedMode === "drone") &&
      (!address.street || !address.city || !address.postalCode)
    ) {
      alert("Veuillez remplir tous les champs obligatoires de l'adresse");
      return;
    }
    // En production, sauvegarder les données de livraison
    // Naviguer vers le checkout
    navigate("/checkout");
  };

  return (
    <div className="bg-white content-stretch flex flex-col gap-[10px] items-center justify-center overflow-clip py-[10px] relative size-full">
      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px overflow-clip relative w-full">
        {/* Header */}
        <div className="relative shrink-0 w-full border-b border-[rgba(0,0,0,0.15)]">
          <div className="content-stretch flex items-center justify-between px-[20px] py-[15px] relative w-full">
            <Link to="/cart" className="cursor-pointer">
              <ChevronLeft className="size-[24px] text-black" />
            </Link>
            <p className="font-['Poppins:Medium',sans-serif] leading-[normal] not-italic text-[18px] text-black">
              Mode de livraison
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
            <div className="bg-[#c5c5c5] h-[5px] w-[63px]" />
            <div className="bg-[#c5c5c5] content-stretch flex items-center justify-center rounded-[50px] size-[30px]">
              <p className="font-['IBM_Plex_Sans:Regular',sans-serif] leading-[normal] not-italic text-[13px] text-black">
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
          {/* Delivery mode selection */}
          <div className="space-y-[15px]">
            <p className="font-['Poppins:Medium',sans-serif] text-[16px] text-black">
              Choisissez votre mode de récupération
            </p>

            {/* Dine-in */}
            <button
              onClick={() => setSelectedMode("dine-in")}
              className={`w-full p-[15px] rounded-[10px] border-2 transition-all ${
                selectedMode === "dine-in"
                  ? "border-[#FFC219] bg-[#FFF9E6]"
                  : "border-[#E5E5E5] bg-white"
              }`}
            >
              <div className="flex items-center gap-[15px]">
                <div
                  className={`p-[10px] rounded-full ${selectedMode === "dine-in" ? "bg-[#FFC219]" : "bg-[#F5F5F5]"}`}
                >
                  <Store
                    className={`size-[24px] ${selectedMode === "dine-in" ? "text-white" : "text-black"}`}
                  />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-['Poppins:Medium',sans-serif] text-[15px] text-black">
                    Sur place
                  </p>
                  <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#666]">
                    Dégustez sur place
                  </p>
                </div>
                <div
                  className={`size-[20px] rounded-full border-2 flex items-center justify-center ${
                    selectedMode === "dine-in"
                      ? "border-[#FFC219]"
                      : "border-[#CCC]"
                  }`}
                >
                  {selectedMode === "dine-in" && (
                    <div className="size-[10px] rounded-full bg-[#FFC219]" />
                  )}
                </div>
              </div>
            </button>

            {/* Pickup */}
            <button
              onClick={() => setSelectedMode("pickup")}
              className={`w-full p-[15px] rounded-[10px] border-2 transition-all ${
                selectedMode === "pickup"
                  ? "border-[#FFC219] bg-[#FFF9E6]"
                  : "border-[#E5E5E5] bg-white"
              }`}
            >
              <div className="flex items-center gap-[15px]">
                <div
                  className={`p-[10px] rounded-full ${selectedMode === "pickup" ? "bg-[#FFC219]" : "bg-[#F5F5F5]"}`}
                >
                  <Package
                    className={`size-[24px] ${selectedMode === "pickup" ? "text-white" : "text-black"}`}
                  />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-['Poppins:Medium',sans-serif] text-[15px] text-black">
                    À emporter
                  </p>
                  <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#666]">
                    Récupérez votre commande
                  </p>
                </div>
                <div
                  className={`size-[20px] rounded-full border-2 flex items-center justify-center ${
                    selectedMode === "pickup"
                      ? "border-[#FFC219]"
                      : "border-[#CCC]"
                  }`}
                >
                  {selectedMode === "pickup" && (
                    <div className="size-[10px] rounded-full bg-[#FFC219]" />
                  )}
                </div>
              </div>
            </button>

            {/* Delivery */}
            <button
              onClick={() => setSelectedMode("delivery")}
              className={`w-full p-[15px] rounded-[10px] border-2 transition-all ${
                selectedMode === "delivery"
                  ? "border-[#FFC219] bg-[#FFF9E6]"
                  : "border-[#E5E5E5] bg-white"
              }`}
            >
              <div className="flex items-center gap-[15px]">
                <div
                  className={`p-[10px] rounded-full ${selectedMode === "delivery" ? "bg-[#FFC219]" : "bg-[#F5F5F5]"}`}
                >
                  <Truck
                    className={`size-[24px] ${selectedMode === "delivery" ? "text-white" : "text-black"}`}
                  />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-['Poppins:Medium',sans-serif] text-[15px] text-black">
                    Livraison
                  </p>
                  <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#666]">
                    Livré chez vous (+ 3.00€)
                  </p>
                </div>
                <div
                  className={`size-[20px] rounded-full border-2 flex items-center justify-center ${
                    selectedMode === "delivery"
                      ? "border-[#FFC219]"
                      : "border-[#CCC]"
                  }`}
                >
                  {selectedMode === "delivery" && (
                    <div className="size-[10px] rounded-full bg-[#FFC219]" />
                  )}
                </div>
              </div>
            </button>

            {/* Drone Delivery */}
            <button
              onClick={() => setSelectedMode("drone")}
              className={`w-full p-[15px] rounded-[10px] border-2 transition-all ${
                selectedMode === "drone"
                  ? "border-[#FFC219] bg-[#FFF9E6]"
                  : "border-[#E5E5E5] bg-white"
              }`}
            >
              <div className="flex items-center gap-[15px]">
                <div
                  className={`p-[10px] rounded-full ${selectedMode === "drone" ? "bg-[#FFC219]" : "bg-[#F5F5F5]"}`}
                >
                  <Plane
                    className={`size-[24px] ${selectedMode === "drone" ? "text-white" : "text-black"}`}
                  />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-['Poppins:Medium',sans-serif] text-[15px] text-black">
                    Livraison par Drone 🚁
                  </p>
                  <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#666]">
                    Ultra rapide - 10 minutes (+ 5.00€)
                  </p>
                </div>
                <div
                  className={`size-[20px] rounded-full border-2 flex items-center justify-center ${
                    selectedMode === "drone"
                      ? "border-[#FFC219]"
                      : "border-[#CCC]"
                  }`}
                >
                  {selectedMode === "drone" && (
                    <div className="size-[10px] rounded-full bg-[#FFC219]" />
                  )}
                </div>
              </div>
            </button>
          </div>

          {/* Address form (only shown for delivery and drone) */}
          {(selectedMode === "delivery" || selectedMode === "drone") && (
            <div className="space-y-[15px] animate-in fade-in duration-300">
              <div className="flex items-center gap-[10px]">
                <MapPin className="size-[20px] text-[#FFC219]" />
                <p className="font-['Poppins:Medium',sans-serif] text-[16px] text-black">
                  Adresse de livraison
                </p>
              </div>

              <div className="space-y-[12px]">
                <div>
                  <label className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#666] mb-[5px] block">
                    Adresse complète <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={address.street}
                    onChange={(e) =>
                      setAddress({ ...address, street: e.target.value })
                    }
                    placeholder="Ex: 12 Rue de la Galette"
                    className="w-full px-[15px] py-[12px] border-[1.5px] border-[#E5E5E5] rounded-[8px] font-['Poppins:Regular',sans-serif] text-[14px] focus:outline-none focus:border-[#FFC219] transition-colors"
                  />
                </div>

                <div className="flex gap-[12px]">
                  <div className="flex-1">
                    <label className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#666] mb-[5px] block">
                      Code postal <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={address.postalCode}
                      onChange={(e) =>
                        setAddress({ ...address, postalCode: e.target.value })
                      }
                      placeholder="53000"
                      className="w-full px-[15px] py-[12px] border-[1.5px] border-[#E5E5E5] rounded-[8px] font-['Poppins:Regular',sans-serif] text-[14px] focus:outline-none focus:border-[#FFC219] transition-colors"
                    />
                  </div>
                  <div className="flex-[2]">
                    <label className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#666] mb-[5px] block">
                      Ville <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={address.city}
                      onChange={(e) =>
                        setAddress({ ...address, city: e.target.value })
                      }
                      placeholder="Laval"
                      className="w-full px-[15px] py-[12px] border-[1.5px] border-[#E5E5E5] rounded-[8px] font-['Poppins:Regular',sans-serif] text-[14px] focus:outline-none focus:border-[#FFC219] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#666] mb-[5px] block">
                    Instructions de livraison (optionnel)
                  </label>
                  <textarea
                    value={address.instructions}
                    onChange={(e) =>
                      setAddress({ ...address, instructions: e.target.value })
                    }
                    placeholder="Ex: Code d'accès, étage, interphone..."
                    rows={3}
                    className="w-full px-[15px] py-[12px] border-[1.5px] border-[#E5E5E5] rounded-[8px] font-['Poppins:Regular',sans-serif] text-[14px] focus:outline-none focus:border-[#FFC219] transition-colors resize-none"
                  />
                </div>
              </div>

              <div className="bg-[#FFF9E6] border border-[#FFC219] rounded-[8px] p-[12px]">
                <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#666]">
                  {selectedMode === "drone" ? "🚁" : "💡"}{" "}
                  <span className="font-['Poppins:Medium',sans-serif] text-black">
                    {selectedMode === "drone" ? "Info :" : "Astuce :"}
                  </span>{" "}
                  {selectedMode === "drone"
                    ? "La livraison par drone est disponible dans un rayon de 5km autour de Quimper."
                    : "Assurez-vous que l'adresse est correcte pour éviter tout problème de livraison."}
                </p>
              </div>
            </div>
          )}

          {/* Restaurant info for pickup/dine-in */}
          {(selectedMode === "pickup" || selectedMode === "dine-in") && (
            <div className="bg-[#F8F8F8] rounded-[10px] p-[15px] space-y-[10px]">
              <p className="font-['Poppins:Medium',sans-serif] text-[14px] text-black">
                📍 Click & Galette Laval
              </p>
              <div className="space-y-[5px]">
                <p className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#666]">
                  12 Place au Beurre
                  <br />
                  53000 Laval
                </p>
                <p className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#666]">
                  📞 02 98 12 34 56
                </p>
                <p className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#666]">
                  🕒 Prêt dans 15-20 minutes
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Continue button */}
        <div className="relative shrink-0 w-full px-[20px] pb-[20px] pt-[10px] border-t border-[rgba(0,0,0,0.1)]">
          <button
            onClick={handleContinue}
            className="w-full bg-[#FFC219] hover:bg-[#FFD145] py-[15px] rounded-[10px] font-['Poppins:Medium',sans-serif] text-[16px] text-white shadow-md transition-colors"
          >
            Continuer
          </button>
        </div>
      </div>
      <div className="bg-black h-[5px] rounded-[100px] shrink-0 w-[134px]" />
    </div>
  );
}
