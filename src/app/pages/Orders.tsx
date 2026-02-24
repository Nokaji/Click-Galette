import { Link } from "react-router";
import { Package, Clock, CheckCircle, XCircle } from "lucide-react";
import BottomNav from "../components/BottomNav";

type OrderStatus = "in-progress" | "completed" | "cancelled";

interface Order {
  id: string;
  orderNumber: string;
  date: string;
  time: string;
  status: OrderStatus;
  deliveryMode: string;
  items: number;
  total: number;
  estimatedTime?: string;
}

// Mock orders
const orders: Order[] = [
  {
    id: "1",
    orderNumber: "283947",
    date: "Aujourd'hui",
    time: "14:23",
    status: "in-progress",
    deliveryMode: "Livraison par drone 🚁",
    items: 5,
    total: 32.45,
    estimatedTime: "10 min",
  },
  {
    id: "2",
    orderNumber: "283812",
    date: "Hier",
    time: "19:15",
    status: "completed",
    deliveryMode: "À emporter 🛍️",
    items: 3,
    total: 24.9,
  },
  {
    id: "3",
    orderNumber: "283654",
    date: "20 Février",
    time: "13:30",
    status: "completed",
    deliveryMode: "Livraison classique 🚗",
    items: 7,
    total: 45.2,
  },
  {
    id: "4",
    orderNumber: "283421",
    date: "18 Février",
    time: "20:45",
    status: "completed",
    deliveryMode: "Sur place 🍽️",
    items: 4,
    total: 38.5,
  },
  {
    id: "5",
    orderNumber: "283189",
    date: "15 Février",
    time: "12:20",
    status: "cancelled",
    deliveryMode: "Livraison classique 🚗",
    items: 2,
    total: 18.9,
  },
];

const getStatusBadge = (status: OrderStatus) => {
  switch (status) {
    case "in-progress":
      return (
        <div className="flex items-center gap-[6px] bg-[#FFF9E6] border border-[#FFC219] px-[10px] py-[5px] rounded-[6px]">
          <Clock className="size-[14px] text-[#FFC219]" />
          <span className="font-['Poppins:Medium',sans-serif] text-[11px] text-[#FFC219]">
            En cours
          </span>
        </div>
      );
    case "completed":
      return (
        <div className="flex items-center gap-[6px] bg-[#E8F9E8] border border-[#52FB1E] px-[10px] py-[5px] rounded-[6px]">
          <CheckCircle className="size-[14px] text-[#52FB1E]" />
          <span className="font-['Poppins:Medium',sans-serif] text-[11px] text-[#52FB1E]">
            Terminée
          </span>
        </div>
      );
    case "cancelled":
      return (
        <div className="flex items-center gap-[6px] bg-[#FFE8E8] border border-[#FF4444] px-[10px] py-[5px] rounded-[6px]">
          <XCircle className="size-[14px] text-[#FF4444]" />
          <span className="font-['Poppins:Medium',sans-serif] text-[11px] text-[#FF4444]">
            Annulée
          </span>
        </div>
      );
  }
};

export default function Orders() {
  const activeOrders = orders.filter((o) => o.status === "in-progress");
  const pastOrders = orders.filter((o) => o.status !== "in-progress");

  return (
    <div className="bg-white content-stretch flex flex-col gap-[10px] items-center justify-center overflow-clip py-[10px] relative size-full">
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start min-h-px min-w-px overflow-clip relative w-full">
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-center min-h-px min-w-px overflow-clip relative w-full">
          {/* Header */}
          <div className="relative shrink-0 w-full border-b border-[rgba(0,0,0,0.15)]">
            <div className="content-stretch flex items-center justify-center px-[20px] py-[15px] relative w-full">
              <p className="font-['Poppins:Medium',sans-serif] leading-[normal] not-italic text-[18px] text-black">
                Mes commandes
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto w-full px-[20px] pb-[20px] space-y-[25px]">
            {/* Active Orders */}
            {activeOrders.length > 0 && (
              <div className="space-y-[15px]">
                <div className="flex items-center gap-[10px]">
                  <div className="bg-[#FFC219] rounded-full p-[8px]">
                    <Package className="size-[16px] text-white" />
                  </div>
                  <p className="font-['Poppins:Bold',sans-serif] text-[16px] text-black">
                    Commandes en cours ({activeOrders.length})
                  </p>
                </div>

                <div className="space-y-[12px]">
                  {activeOrders.map((order) => (
                    <Link
                      key={order.id}
                      to={`/order-tracking/${order.orderNumber}`}
                      className="block bg-gradient-to-br from-[#FFF9E6] to-[#FFE8A3] rounded-[15px] p-[20px] border-2 border-[#FFC219] shadow-lg hover:shadow-xl transition-all"
                    >
                      <div className="flex items-start justify-between mb-[12px]">
                        <div>
                          <p className="font-['Poppins:Bold',sans-serif] text-[18px] text-[#FFC219] mb-[2px]">
                            #{order.orderNumber}
                          </p>
                          <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#666]">
                            {order.date} à {order.time}
                          </p>
                        </div>
                        {getStatusBadge(order.status)}
                      </div>

                      <div className="bg-white/60 rounded-[10px] p-[12px] mb-[12px] space-y-[8px]">
                        <div className="flex items-center justify-between">
                          <p className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#666]">
                            Mode de livraison
                          </p>
                          <p className="font-['Poppins:Medium',sans-serif] text-[13px] text-black">
                            {order.deliveryMode}
                          </p>
                        </div>
                        <div className="flex items-center justify-between">
                          <p className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#666]">
                            Articles
                          </p>
                          <p className="font-['Poppins:Medium',sans-serif] text-[13px] text-black">
                            {order.items} articles
                          </p>
                        </div>
                        <div className="flex items-center justify-between">
                          <p className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#666]">
                            Total
                          </p>
                          <p className="font-['Poppins:Bold',sans-serif] text-[15px] text-[#FFC219]">
                            {order.total.toFixed(2)}€
                          </p>
                        </div>
                      </div>

                      {order.estimatedTime && (
                        <div className="flex items-center justify-center gap-[8px] bg-[#FFC219] rounded-[8px] py-[10px]">
                          <Clock className="size-[16px] text-white" />
                          <p className="font-['Poppins:Bold',sans-serif] text-[13px] text-white">
                            Arrivée estimée : {order.estimatedTime}
                          </p>
                        </div>
                      )}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Past Orders */}
            {pastOrders.length > 0 && (
              <div className="space-y-[15px]">
                <div className="flex items-center gap-[10px]">
                  <div className="bg-[#E5E5E5] rounded-full p-[8px]">
                    <CheckCircle className="size-[16px] text-[#666]" />
                  </div>
                  <p className="font-['Poppins:Bold',sans-serif] text-[16px] text-black">
                    Historique ({pastOrders.length})
                  </p>
                </div>

                <div className="space-y-[12px]">
                  {pastOrders.map((order) => (
                    <Link
                      key={order.id}
                      to={`/order-tracking/${order.orderNumber}`}
                      className="block bg-white rounded-[15px] p-[16px] border-2 border-[#E5E5E5] hover:border-[#FFC219] shadow-sm hover:shadow-md transition-all"
                    >
                      <div className="flex items-start justify-between mb-[10px]">
                        <div>
                          <p className="font-['Poppins:Bold',sans-serif] text-[16px] text-black mb-[2px]">
                            #{order.orderNumber}
                          </p>
                          <p className="font-['Poppins:Regular',sans-serif] text-[11px] text-[#999]">
                            {order.date} à {order.time}
                          </p>
                        </div>
                        {getStatusBadge(order.status)}
                      </div>

                      <div className="flex items-center justify-between py-[8px] border-t border-[#F5F5F5]">
                        <div>
                          <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#666] mb-[2px]">
                            {order.deliveryMode}
                          </p>
                          <p className="font-['Poppins:Regular',sans-serif] text-[11px] text-[#999]">
                            {order.items} articles
                          </p>
                        </div>
                        <p className="font-['Poppins:Bold',sans-serif] text-[16px] text-black">
                          {order.total.toFixed(2)}€
                        </p>
                      </div>

                      {order.status === "completed" && (
                        <button className="w-full mt-[10px] bg-[#FFF9E6] hover:bg-[#FFC219] border border-[#FFC219] py-[10px] rounded-[8px] font-['Poppins:Medium',sans-serif] text-[12px] text-[#FFC219] hover:text-white transition-all">
                          Commander à nouveau
                        </button>
                      )}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Empty state */}
            {orders.length === 0 && (
              <div className="flex flex-col items-center justify-center py-[60px] text-center">
                <div className="text-[60px] mb-[20px]">📦</div>
                <p className="font-['Poppins:Bold',sans-serif] text-[18px] text-black mb-[10px]">
                  Aucune commande
                </p>
                <p className="font-['Poppins:Regular',sans-serif] text-[14px] text-[#666] mb-[25px] px-[40px]">
                  Vous n'avez pas encore passé de commande. Découvrez nos
                  délicieuses galettes !
                </p>
                <Link
                  to="/menu"
                  className="bg-[#FFC219] hover:bg-[#FFD145] px-[30px] py-[15px] rounded-[12px] font-['Poppins:Medium',sans-serif] text-[16px] text-white shadow-md transition-colors"
                >
                  Commander maintenant
                </Link>
              </div>
            )}
          </div>
        </div>

        <BottomNav active="account" />
      </div>
      <div className="bg-black h-[5px] rounded-[100px] shrink-0 w-[134px]" />
    </div>
  );
}
