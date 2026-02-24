import { Link } from 'react-router';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ArrowLeft } from 'lucide-react';

export default function Cart() {
  const { items, updateQuantity, removeItem, total, itemCount } = useCart();

  return (
    <div className="bg-white content-stretch flex flex-col gap-[10px] items-center justify-center overflow-clip py-[10px] relative size-full">
      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px overflow-clip relative w-full">
        {/* Header */}
        <div className="relative shrink-0 w-full border-b border-[rgba(0,0,0,0.15)]">
          <div className="content-stretch flex items-center justify-between px-[20px] py-[15px] relative w-full">
            <Link to="/menu" className="cursor-pointer">
              <ArrowLeft className="size-[24px] text-black" />
            </Link>
            <p className="font-['Poppins:Medium',sans-serif] leading-[normal] not-italic text-[18px] text-black">Mon panier</p>
            <div className="w-[24px]" />
          </div>
        </div>

        {/* Progress indicator */}
        <div className="relative shrink-0 w-full px-[20px] py-[20px]">
          <div className="flex items-center justify-center gap-[10px]">
            <div className="bg-[#ffc219] content-stretch flex items-center justify-center rounded-[50px] size-[30px]">
              <p className="font-['IBM_Plex_Sans:Regular',sans-serif] leading-[normal] not-italic text-[13px] text-white">1</p>
            </div>
            <div className="bg-[#c5c5c5] h-[5px] w-[63px]" />
            <div className="bg-[#c5c5c5] content-stretch flex items-center justify-center rounded-[50px] size-[30px]">
              <p className="font-['IBM_Plex_Sans:Regular',sans-serif] leading-[normal] not-italic text-[13px] text-black">2</p>
            </div>
            <div className="bg-[#c5c5c5] h-[5px] w-[63px]" />
            <div className="bg-[#c5c5c5] content-stretch flex items-center justify-center rounded-[50px] size-[30px]">
              <p className="font-['IBM_Plex_Sans:Regular',sans-serif] leading-[normal] not-italic text-[13px] text-black">3</p>
            </div>
            <div className="bg-[#c5c5c5] h-[5px] w-[63px]" />
            <div className="bg-[#c5c5c5] content-stretch flex items-center justify-center rounded-[50px] size-[30px]">
              <p className="font-['IBM_Plex_Sans:Regular',sans-serif] leading-[normal] not-italic text-[13px] text-black">4</p>
            </div>
          </div>
        </div>

        {/* Cart items or empty state */}
        <div className="flex-1 overflow-y-auto w-full px-[20px] pb-[20px]">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-[20px]">
              <div className="text-[60px]">🛒</div>
              <p className="font-['Poppins:Medium',sans-serif] text-[18px] text-black text-center">Votre panier est vide</p>
              <p className="font-['Poppins:Regular',sans-serif] text-[14px] text-[#666] text-center px-[40px]">
                Ajoutez des galettes délicieuses pour commencer votre commande !
              </p>
              <Link
                to="/menu"
                className="bg-[#FFC219] hover:bg-[#FFD145] px-[30px] py-[12px] rounded-[10px] font-['Poppins:Medium',sans-serif] text-[14px] text-white transition-colors"
              >
                Voir le menu
              </Link>
            </div>
          ) : (
            <div className="space-y-[15px]">
              {items.map((item) => (
                <div key={item.id} className="bg-white rounded-[10px] border border-[#E5E5E5] overflow-hidden shadow-sm">
                  <div className="flex gap-[15px] p-[15px]">
                    <div className="relative w-[80px] h-[80px] rounded-[8px] overflow-hidden shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 space-y-[8px]">
                      <div className="flex justify-between items-start">
                        <p className="font-['Poppins:Medium',sans-serif] text-[14px] text-black pr-[10px]">{item.name}</p>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-red-500 hover:text-red-600 transition-colors"
                        >
                          <Trash2 className="size-[18px]" />
                        </button>
                      </div>
                      <p className="font-['Poppins:Bold',sans-serif] text-[16px] text-[#FFC219]">
                        {(item.price * item.quantity).toFixed(2)}€
                      </p>
                      <div className="flex items-center gap-[12px]">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="bg-[#F5F5F5] hover:bg-[#E5E5E5] rounded-full p-[6px] transition-colors"
                        >
                          <Minus className="size-[14px] text-black" />
                        </button>
                        <span className="font-['Poppins:Medium',sans-serif] text-[16px] text-black w-[30px] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="bg-[#FFC219] hover:bg-[#FFD145] rounded-full p-[6px] transition-colors"
                        >
                          <Plus className="size-[14px] text-white" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bottom summary and checkout */}
        {items.length > 0 && (
          <div className="relative shrink-0 w-full px-[20px] pb-[20px] pt-[15px] border-t border-[rgba(0,0,0,0.1)] space-y-[15px]">
            {/* Total */}
            <div className="flex justify-between items-center">
              <div>
                <p className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#666]">
                  {itemCount} article{itemCount > 1 ? 's' : ''}
                </p>
                <p className="font-['Poppins:Medium',sans-serif] text-[18px] text-black">Total</p>
              </div>
              <p className="font-['Poppins:Bold',sans-serif] text-[24px] text-[#FFC219]">
                {total.toFixed(2)}€
              </p>
            </div>

            {/* Checkout button */}
            <Link
              to="/delivery"
              className="block w-full bg-[#FFC219] hover:bg-[#FFD145] py-[15px] rounded-[10px] font-['Poppins:Medium',sans-serif] text-[16px] text-white text-center shadow-md transition-colors"
            >
              Choisir le mode de livraison
            </Link>

            {/* Continue shopping */}
            <Link
              to="/menu"
              className="block w-full text-center font-['Poppins:Regular',sans-serif] text-[14px] text-[#666] hover:text-black transition-colors"
            >
              Continuer mes achats
            </Link>
          </div>
        )}
      </div>
      <div className="bg-black h-[5px] rounded-[100px] shrink-0 w-[134px]" />
    </div>
  );
}
