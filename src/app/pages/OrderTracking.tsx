import { useState, useEffect } from "react";
import { Link } from "react-router";
import {
  ChevronLeft,
  Package,
  Truck,
  Home,
  CheckCircle,
  Clock,
  MapPin,
  Phone,
  User,
  CreditCard,
} from "lucide-react";

type OrderStatus =
  | "confirmed"
  | "preparing"
  | "ready"
  | "in-transit"
  | "delivered";
type DeliveryMode = "delivery" | "pickup" | "dine-in" | "drone";

interface OrderData {
  orderNumber: string;
  status: OrderStatus;
  deliveryMode: DeliveryMode;
  estimatedTime: string;
  address?: string;
  customerName: string;
  customerPhone: string;
  items: { name: string; quantity: number; price: number }[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  paymentMethod: string;
  orderTime: string;
}

// Mock data - en production, récupérer depuis l'API
const mockOrder: OrderData = {
  orderNumber: "283947",
  status: "preparing",
  deliveryMode: "drone",
  estimatedTime: "10 minutes",
  address: "15 Rue de la République, 53000 Laval",
  customerName: "Jean Dupont",
  customerPhone: "+33 6 12 34 56 78",
  items: [
    { name: "La Complète Royal", quantity: 2, price: 9.5 },
    { name: "Crêpe Nutella", quantity: 1, price: 4.5 },
    { name: "Cidre Brut", quantity: 2, price: 3.5 },
  ],
  subtotal: 30.5,
  deliveryFee: 5.0,
  discount: 3.05,
  total: 32.45,
  paymentMethod: "Carte ••••4242",
  orderTime: "14:23",
};

const statusSteps = [
  { id: "confirmed", label: "Commande confirmée", icon: CheckCircle },
  { id: "preparing", label: "En préparation", icon: Package },
  { id: "ready", label: "Prête", icon: Clock },
  { id: "in-transit", label: "En livraison", icon: Truck },
  { id: "delivered", label: "Livrée", icon: Home },
];

const getStatusIndex = (status: OrderStatus): number => {
  return statusSteps.findIndex((step) => step.id === status);
};

const getDeliveryModeLabel = (mode: DeliveryMode): string => {
  switch (mode) {
    case "delivery":
      return "Livraison classique";
    case "drone":
      return "Livraison par drone";
    case "pickup":
      return "À emporter";
    case "dine-in":
      return "Sur place";
    default:
      return "Livraison";
  }
};

const getDeliveryModeIcon = (mode: DeliveryMode): string => {
  switch (mode) {
    case "delivery":
      return "🚗";
    case "drone":
      return "🚁";
    case "pickup":
      return "🛍️";
    case "dine-in":
      return "🍽️";
    default:
      return "📦";
  }
};

export default function OrderTracking() {
  const [order] = useState<OrderData>(mockOrder);
  const [currentStatusIndex, setCurrentStatusIndex] = useState(
    getStatusIndex(order.status),
  );
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Simuler la progression de la commande
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStatusIndex((prev) => {
        if (prev < statusSteps.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 15000); // Change status every 15 seconds for demo

    return () => clearInterval(interval);
  }, []);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1000);
  };

  return (
    <div className="bg-white content-stretch flex flex-col gap-[10px] items-center justify-center overflow-clip py-[10px] relative size-full">
      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px overflow-clip relative w-full">
        {/* Header */}
        <div className="relative shrink-0 w-full border-b border-[rgba(0,0,0,0.15)]">
          <div className="content-stretch flex items-center justify-between px-[20px] py-[15px] relative w-full">
            <Link to="/orders" className="cursor-pointer">
              <ChevronLeft className="size-[24px] text-black" />
            </Link>
            <p className="font-['Poppins:Medium',sans-serif] leading-[normal] not-italic text-[18px] text-black">
              Suivi de commande
            </p>
            <button onClick={handleRefresh} className="cursor-pointer">
              <div
                className={`text-[24px] ${isRefreshing ? "animate-spin" : ""}`}
              >
                🔄
              </div>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto w-full px-[20px] py-[20px] space-y-[25px]">
          {/* Order Number & Status */}
          <div className="bg-gradient-to-br from-[#FFF9E6] to-[#FFE8A3] rounded-[15px] p-[20px] border border-[#FFC219] shadow-md">
            <div className="flex items-center justify-between mb-[12px]">
              <div>
                <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#666]">
                  Commande
                </p>
                <p className="font-['Poppins:Bold',sans-serif] text-[24px] text-[#FFC219]">
                  #{order.orderNumber}
                </p>
              </div>
              <div className="text-[40px]">
                {getDeliveryModeIcon(order.deliveryMode)}
              </div>
            </div>
            <div className="flex items-center gap-[8px] bg-white/60 rounded-[8px] px-[12px] py-[8px]">
              <Clock className="size-[16px] text-[#FFC219]" />
              <p className="font-['Poppins:Medium',sans-serif] text-[13px] text-black">
                Commandée à {order.orderTime} • Arrivée estimée :{" "}
                {order.estimatedTime}
              </p>
            </div>
          </div>

          {/* Delivery Mode Info */}
          <div className="bg-white rounded-[15px] p-[20px] border-2 border-[#E5E5E5] shadow-sm">
            <div className="flex items-center gap-[12px] mb-[15px]">
              <div className="bg-[#FFF9E6] rounded-full p-[12px]">
                {order.deliveryMode === "delivery" && (
                  <Truck className="size-[24px] text-[#FFC219]" />
                )}
                {order.deliveryMode === "drone" && (
                  <span className="text-[24px]">🚁</span>
                )}
                {order.deliveryMode === "pickup" && (
                  <Package className="size-[24px] text-[#FFC219]" />
                )}
                {order.deliveryMode === "dine-in" && (
                  <span className="text-[24px]">🍽️</span>
                )}
              </div>
              <div>
                <p className="font-['Poppins:Bold',sans-serif] text-[16px] text-black">
                  {getDeliveryModeLabel(order.deliveryMode)}
                </p>
                <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#666]">
                  {order.deliveryMode === "dine-in"
                    ? "Service à table"
                    : order.deliveryMode === "pickup"
                      ? "Retrait au restaurant"
                      : "Livraison à domicile"}
                </p>
              </div>
            </div>

            {(order.deliveryMode === "delivery" ||
              order.deliveryMode === "drone") &&
              order.address && (
                <div className="bg-[#F8F8F8] rounded-[10px] p-[12px] flex items-start gap-[10px]">
                  <MapPin className="size-[18px] text-[#FFC219] mt-[2px] flex-shrink-0" />
                  <div>
                    <p className="font-['Poppins:Medium',sans-serif] text-[13px] text-black mb-[2px]">
                      Adresse de livraison
                    </p>
                    <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#666]">
                      {order.address}
                    </p>
                  </div>
                </div>
              )}

            {order.deliveryMode === "pickup" && (
              <div className="bg-[#F8F8F8] rounded-[10px] p-[12px] flex items-start gap-[10px]">
                <MapPin className="size-[18px] text-[#FFC219] mt-[2px] flex-shrink-0" />
                <div>
                  <p className="font-['Poppins:Medium',sans-serif] text-[13px] text-black mb-[2px]">
                    Lieu de retrait
                  </p>
                  <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#666]">
                    Click & Galette
                    <br />
                    12 Place au Beurre, 29000 Quimper
                  </p>
                </div>
              </div>
            )}

            {order.deliveryMode === "dine-in" && (
              <div className="bg-[#F8F8F8] rounded-[10px] p-[12px] flex items-start gap-[10px]">
                <MapPin className="size-[18px] text-[#FFC219] mt-[2px] flex-shrink-0" />
                <div>
                  <p className="font-['Poppins:Medium',sans-serif] text-[13px] text-black mb-[2px]">
                    Restaurant
                  </p>
                  <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#666]">
                    Click & Galette
                    <br />
                    12 Place au Beurre, 29000 Quimper
                    <br />
                    Table N° à confirmer sur place
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Vertical Progress Tracker */}
          <div className="bg-white rounded-[15px] p-[20px] border-2 border-[#E5E5E5] shadow-sm">
            <p className="font-['Poppins:Bold',sans-serif] text-[16px] text-black mb-[20px]">
              État de la commande
            </p>

            <div className="relative">
              {statusSteps.map((step, index) => {
                const Icon = step.icon;
                const isCompleted = index <= currentStatusIndex;
                const isCurrent = index === currentStatusIndex;
                const isLast = index === statusSteps.length - 1;

                return (
                  <div key={step.id} className="relative">
                    <div className="flex items-start gap-[15px]">
                      {/* Icon & Line */}
                      <div className="flex flex-col items-center">
                        <div
                          className={`rounded-full p-[12px] transition-all duration-500 ${
                            isCompleted
                              ? "bg-[#FFC219] shadow-md"
                              : "bg-[#F5F5F5] border-2 border-[#E5E5E5]"
                          } ${isCurrent ? "animate-pulse" : ""}`}
                        >
                          <Icon
                            className={`size-[24px] transition-colors ${
                              isCompleted ? "text-white" : "text-[#CCC]"
                            }`}
                          />
                        </div>

                        {!isLast && (
                          <div
                            className={`w-[2px] h-[60px] transition-all duration-500 ${
                              index < currentStatusIndex
                                ? "bg-[#FFC219]"
                                : "bg-[#E5E5E5]"
                            }`}
                          />
                        )}
                      </div>

                      {/* Content */}
                      <div className={`flex-1 ${isLast ? "" : "pb-[20px]"}`}>
                        <p
                          className={`font-['Poppins:Medium',sans-serif] text-[15px] transition-colors ${
                            isCompleted ? "text-black" : "text-[#999]"
                          }`}
                        >
                          {step.label}
                        </p>

                        {isCurrent && (
                          <div className="mt-[8px] bg-[#FFF9E6] border border-[#FFC219] rounded-[8px] px-[12px] py-[8px]">
                            <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#666]">
                              {step.id === "confirmed" &&
                                "✅ Votre commande a été confirmée"}
                              {step.id === "preparing" &&
                                "👨‍🍳 Nos chefs préparent votre commande avec soin"}
                              {step.id === "ready" &&
                                "✨ Votre commande est prête !"}
                              {step.id === "in-transit" &&
                                order.deliveryMode === "drone" &&
                                "🚁 Le drone est en route vers vous !"}
                              {step.id === "in-transit" &&
                                order.deliveryMode === "delivery" &&
                                "🚗 Livraison en cours"}
                              {step.id === "in-transit" &&
                                order.deliveryMode === "pickup" &&
                                "📦 Prêt à être récupéré"}
                              {step.id === "delivered" && "🎉 Bon appétit !"}
                            </p>
                          </div>
                        )}

                        {isCompleted && !isCurrent && (
                          <p className="font-['Poppins:Regular',sans-serif] text-[11px] text-[#999] mt-[4px]">
                            ✓ Terminé
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Order Items */}
          <div className="bg-white rounded-[15px] p-[20px] border-2 border-[#E5E5E5] shadow-sm">
            <p className="font-['Poppins:Bold',sans-serif] text-[16px] text-black mb-[15px]">
              Détails de la commande
            </p>

            <div className="space-y-[12px]">
              {order.items.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between py-[8px] border-b border-[#F5F5F5] last:border-0"
                >
                  <div className="flex items-center gap-[10px]">
                    <div className="bg-[#FFF9E6] rounded-[6px] px-[8px] py-[4px]">
                      <p className="font-['Poppins:Bold',sans-serif] text-[12px] text-[#FFC219]">
                        x{item.quantity}
                      </p>
                    </div>
                    <p className="font-['Poppins:Regular',sans-serif] text-[14px] text-black">
                      {item.name}
                    </p>
                  </div>
                  <p className="font-['Poppins:Medium',sans-serif] text-[14px] text-black">
                    {(item.price * item.quantity).toFixed(2)}€
                  </p>
                </div>
              ))}
            </div>

            {/* Pricing Summary */}
            <div className="mt-[15px] pt-[15px] border-t-2 border-[#E5E5E5] space-y-[8px]">
              <div className="flex justify-between items-center">
                <p className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#666]">
                  Sous-total
                </p>
                <p className="font-['Poppins:Regular',sans-serif] text-[13px] text-black">
                  {order.subtotal.toFixed(2)}€
                </p>
              </div>

              {order.deliveryFee > 0 && (
                <div className="flex justify-between items-center">
                  <p className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#666]">
                    Frais de livraison
                  </p>
                  <p className="font-['Poppins:Regular',sans-serif] text-[13px] text-black">
                    {order.deliveryFee.toFixed(2)}€
                  </p>
                </div>
              )}

              {order.discount > 0 && (
                <div className="flex justify-between items-center">
                  <p className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#52FB1E]">
                    Réduction
                  </p>
                  <p className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#52FB1E]">
                    -{order.discount.toFixed(2)}€
                  </p>
                </div>
              )}

              <div className="flex justify-between items-center pt-[8px] border-t border-[#F5F5F5]">
                <p className="font-['Poppins:Bold',sans-serif] text-[16px] text-black">
                  Total
                </p>
                <p className="font-['Poppins:Bold',sans-serif] text-[18px] text-[#FFC219]">
                  {order.total.toFixed(2)}€
                </p>
              </div>
            </div>
          </div>

          {/* Customer & Payment Info */}
          <div className="bg-white rounded-[15px] p-[20px] border-2 border-[#E5E5E5] shadow-sm space-y-[15px]">
            <p className="font-['Poppins:Bold',sans-serif] text-[16px] text-black">
              Informations
            </p>

            <div className="space-y-[12px]">
              <div className="flex items-center gap-[12px] bg-[#F8F8F8] rounded-[10px] p-[12px]">
                <User className="size-[18px] text-[#FFC219]" />
                <div>
                  <p className="font-['Poppins:Regular',sans-serif] text-[11px] text-[#999]">
                    Client
                  </p>
                  <p className="font-['Poppins:Medium',sans-serif] text-[13px] text-black">
                    {order.customerName}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-[12px] bg-[#F8F8F8] rounded-[10px] p-[12px]">
                <Phone className="size-[18px] text-[#FFC219]" />
                <div>
                  <p className="font-['Poppins:Regular',sans-serif] text-[11px] text-[#999]">
                    Téléphone
                  </p>
                  <p className="font-['Poppins:Medium',sans-serif] text-[13px] text-black">
                    {order.customerPhone}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-[12px] bg-[#F8F8F8] rounded-[10px] p-[12px]">
                <CreditCard className="size-[18px] text-[#FFC219]" />
                <div>
                  <p className="font-['Poppins:Regular',sans-serif] text-[11px] text-[#999]">
                    Paiement
                  </p>
                  <p className="font-['Poppins:Medium',sans-serif] text-[13px] text-black">
                    {order.paymentMethod}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Help Section */}
          <div className="bg-gradient-to-br from-[#FFF9E6] to-white rounded-[15px] p-[20px] border border-[#FFC219]">
            <p className="font-['Poppins:Bold',sans-serif] text-[15px] text-black mb-[10px]">
              Besoin d'aide ?
            </p>
            <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#666] mb-[15px]">
              Notre équipe est disponible pour répondre à toutes vos questions
            </p>
            <div className="flex gap-[10px]">
              <button className="flex-1 bg-[#FFC219] hover:bg-[#FFD145] py-[12px] rounded-[10px] font-['Poppins:Medium',sans-serif] text-[13px] text-white transition-colors">
                📞 Appeler
              </button>
              <button className="flex-1 bg-white border-2 border-[#FFC219] hover:bg-[#FFF9E6] py-[12px] rounded-[10px] font-['Poppins:Medium',sans-serif] text-[13px] text-[#FFC219] transition-colors">
                💬 Chat
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="relative shrink-0 w-full px-[20px] pb-[20px] pt-[15px] border-t border-[rgba(0,0,0,0.1)] space-y-[10px]">
          <Link
            to="/menu"
            className="block w-full bg-[#FFC219] hover:bg-[#FFD145] py-[15px] rounded-[12px] font-['Poppins:Medium',sans-serif] text-[16px] text-white text-center shadow-md transition-colors"
          >
            Commander à nouveau
          </Link>
          <button className="w-full border-2 border-[#E5E5E5] bg-white hover:bg-[#F5F5F5] py-[12px] rounded-[12px] font-['Poppins:Regular',sans-serif] text-[14px] text-[#666] text-center transition-colors">
            📥 Télécharger le reçu
          </button>
        </div>
      </div>
      <div className="bg-black h-[5px] rounded-[100px] shrink-0 w-[134px]" />
    </div>
  );
}
