import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { ChevronLeft, CreditCard, Smartphone, Wallet, Lock, CheckCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';

type PaymentMethod = 'saved-card' | 'new-card' | 'apple-pay' | 'google-pay' | 'paypal';

// Mock saved card (en production, récupérer depuis le compte utilisateur)
const savedCard = {
  last4: '4242',
  type: 'visa',
  expiry: '12/25',
  holderName: 'JEAN DUPONT',
};

export default function PaymentCheckout() {
  const navigate = useNavigate();
  const { total } = useCart();
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('saved-card');
  const [cvvSavedCard, setCvvSavedCard] = useState('');
  const [cardDetails, setCardDetails] = useState({
    number: '',
    name: '',
    expiry: '',
    cvv: '',
  });
  const [isProcessing, setIsProcessing] = useState(false);

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0; i < match.length; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length) {
      return parts.join(' ');
    } else {
      return value;
    }
  };

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(e.target.value);
    if (formatted.length <= 19) {
      setCardDetails({ ...cardDetails, number: formatted });
    }
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatExpiry(e.target.value);
    if (formatted.length <= 5) {
      setCardDetails({ ...cardDetails, expiry: formatted });
    }
  };

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/gi, '');
    if (value.length <= 4) {
      setCardDetails({ ...cardDetails, cvv: value });
    }
  };

  const handleCvvSavedCardChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/gi, '');
    if (value.length <= 4) {
      setCvvSavedCard(value);
    }
  };

  const handlePayment = async () => {
    if (selectedMethod === 'saved-card') {
      if (!cvvSavedCard || cvvSavedCard.length < 3) {
        alert('Veuillez entrer le CVV de votre carte');
        return;
      }
    } else if (selectedMethod === 'new-card') {
      if (!cardDetails.number || !cardDetails.name || !cardDetails.expiry || !cardDetails.cvv) {
        alert('Veuillez remplir tous les champs de la carte');
        return;
      }
      if (cardDetails.number.replace(/\s/g, '').length !== 16) {
        alert('Numéro de carte invalide');
        return;
      }
      if (cardDetails.cvv.length < 3) {
        alert('CVV invalide');
        return;
      }
    }

    setIsProcessing(true);
    
    // Simulation du traitement du paiement
    setTimeout(() => {
      setIsProcessing(false);
      navigate('/order-confirmation');
    }, 2000);
  };

  return (
    <div className="bg-white content-stretch flex flex-col gap-[10px] items-center justify-center overflow-clip py-[10px] relative size-full">
      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px overflow-clip relative w-full">
        {/* Header */}
        <div className="relative shrink-0 w-full border-b border-[rgba(0,0,0,0.15)]">
          <div className="content-stretch flex items-center justify-between px-[20px] py-[15px] relative w-full">
            <Link to="/checkout" className="cursor-pointer">
              <ChevronLeft className="size-[24px] text-black" />
            </Link>
            <p className="font-['Poppins:Medium',sans-serif] leading-[normal] not-italic text-[18px] text-black">Paiement</p>
            <div className="w-[24px]" />
          </div>
        </div>

        {/* Progress indicator */}
        <div className="relative shrink-0 w-full px-[20px] py-[20px]">
          <div className="flex items-center justify-center gap-[10px]">
            <div className="bg-[#ffc219] content-stretch flex items-center justify-center rounded-[50px] size-[30px]">
              <p className="font-['IBM_Plex_Sans:Regular',sans-serif] leading-[normal] not-italic text-[13px] text-white">1</p>
            </div>
            <div className="bg-[#ffc219] h-[5px] w-[63px]" />
            <div className="bg-[#ffc219] content-stretch flex items-center justify-center rounded-[50px] size-[30px]">
              <p className="font-['IBM_Plex_Sans:Regular',sans-serif] leading-[normal] not-italic text-[13px] text-white">2</p>
            </div>
            <div className="bg-[#ffc219] h-[5px] w-[63px]" />
            <div className="bg-[#ffc219] content-stretch flex items-center justify-center rounded-[50px] size-[30px]">
              <p className="font-['IBM_Plex_Sans:Regular',sans-serif] leading-[normal] not-italic text-[13px] text-white">3</p>
            </div>
            <div className="bg-[#ffc219] h-[5px] w-[63px]" />
            <div className="bg-[#ffc219] content-stretch flex items-center justify-center rounded-[50px] size-[30px]">
              <p className="font-['IBM_Plex_Sans:Regular',sans-serif] leading-[normal] not-italic text-[13px] text-white">4</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto w-full px-[20px] pb-[20px] space-y-[20px]">
          {/* Total to pay */}
          <div className="bg-[#FFF9E6] border-2 border-[#FFC219] rounded-[12px] p-[20px] text-center">
            <p className="font-['Poppins:Regular',sans-serif] text-[14px] text-[#666] mb-[5px]">Montant à payer</p>
            <p className="font-['Poppins:Bold',sans-serif] text-[32px] text-[#FFC219]">{total.toFixed(2)}€</p>
          </div>

          {/* Payment method selection */}
          <div className="space-y-[15px]">
            <div className="flex items-center justify-between">
              <p className="font-['Poppins:Medium',sans-serif] text-[16px] text-black">Choisir un mode de paiement</p>
              <Link to="/payment" className="text-[#FFC219] font-['Poppins:Regular',sans-serif] text-[12px] hover:underline">
                Gérer mes cartes
              </Link>
            </div>
            
            {/* Saved Card */}
            <button
              onClick={() => setSelectedMethod('saved-card')}
              className={`w-full p-[15px] rounded-[12px] border-2 transition-all ${
                selectedMethod === 'saved-card' 
                  ? 'border-[#FFC219] bg-[#FFF9E6] shadow-md' 
                  : 'border-[#E5E5E5] bg-white'
              }`}
            >
              <div className="flex items-center gap-[15px]">
                <div className={`p-[10px] rounded-full ${selectedMethod === 'saved-card' ? 'bg-[#FFC219]' : 'bg-[#F5F5F5]'}`}>
                  <CreditCard className={`size-[24px] ${selectedMethod === 'saved-card' ? 'text-white' : 'text-black'}`} />
                </div>
                <div className="flex-1 text-left">
                  <div className="flex items-center gap-[8px]">
                    <p className="font-['Poppins:Medium',sans-serif] text-[15px] text-black uppercase">{savedCard.type}</p>
                    <span className="bg-[#52FB1E] text-white text-[10px] px-[8px] py-[2px] rounded-[4px] font-['Poppins:Bold',sans-serif]">
                      PAR DÉFAUT
                    </span>
                  </div>
                  <p className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#666] mt-[2px]">
                    •••• •••• •••• {savedCard.last4}
                  </p>
                  <p className="font-['Poppins:Regular',sans-serif] text-[11px] text-[#999]">
                    Expire le {savedCard.expiry}
                  </p>
                </div>
                <div className={`size-[20px] rounded-full border-2 flex items-center justify-center ${
                  selectedMethod === 'saved-card' ? 'border-[#FFC219]' : 'border-[#CCC]'
                }`}>
                  {selectedMethod === 'saved-card' && <div className="size-[10px] rounded-full bg-[#FFC219]" />}
                </div>
              </div>
            </button>

            {/* CVV for saved card */}
            {selectedMethod === 'saved-card' && (
              <div className="bg-[#FFF9E6] border border-[#FFC219] rounded-[12px] p-[15px] space-y-[10px] animate-in fade-in duration-300">
                <p className="font-['Poppins:Medium',sans-serif] text-[13px] text-black">Pour des raisons de sécurité, veuillez entrer votre CVV</p>
                <div className="flex gap-[12px] items-end">
                  <div className="flex-1">
                    <label className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#666] mb-[5px] block">
                      CVV <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={cvvSavedCard}
                      onChange={handleCvvSavedCardChange}
                      placeholder="123"
                      maxLength={4}
                      className="w-full px-[15px] py-[12px] border-[1.5px] border-[#E5E5E5] rounded-[8px] font-['Poppins:Regular',sans-serif] text-[14px] focus:outline-none focus:border-[#FFC219] transition-colors"
                    />
                  </div>
                  <div className="bg-white rounded-[8px] p-[10px] border border-[#E5E5E5]">
                    <p className="font-['Poppins:Regular',sans-serif] text-[10px] text-[#666] text-center">
                      3 chiffres au dos<br/>de votre carte
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* New Credit Card */}
            <button
              onClick={() => setSelectedMethod('new-card')}
              className={`w-full p-[15px] rounded-[12px] border-2 transition-all ${
                selectedMethod === 'new-card' 
                  ? 'border-[#FFC219] bg-[#FFF9E6] shadow-md' 
                  : 'border-[#E5E5E5] bg-white'
              }`}
            >
              <div className="flex items-center gap-[15px]">
                <div className={`p-[10px] rounded-full ${selectedMethod === 'new-card' ? 'bg-[#FFC219]' : 'bg-[#F5F5F5]'}`}>
                  <CreditCard className={`size-[24px] ${selectedMethod === 'new-card' ? 'text-white' : 'text-black'}`} />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-['Poppins:Medium',sans-serif] text-[15px] text-black">Nouvelle carte bancaire</p>
                  <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#666]">Visa, Mastercard, Amex</p>
                </div>
                <div className={`size-[20px] rounded-full border-2 flex items-center justify-center ${
                  selectedMethod === 'new-card' ? 'border-[#FFC219]' : 'border-[#CCC]'
                }`}>
                  {selectedMethod === 'new-card' && <div className="size-[10px] rounded-full bg-[#FFC219]" />}
                </div>
              </div>
            </button>

            {/* Divider */}
            <div className="relative py-[5px]">
              <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-[#E5E5E5]" />
              <div className="relative bg-white w-[120px] mx-auto px-[10px]">
                <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#666] text-center">Paiement express</p>
              </div>
            </div>

            {/* Apple Pay */}
            <button
              onClick={() => setSelectedMethod('apple-pay')}
              className={`w-full p-[15px] rounded-[12px] border-2 transition-all ${
                selectedMethod === 'apple-pay' 
                  ? 'border-[#FFC219] bg-[#FFF9E6] shadow-md' 
                  : 'border-[#E5E5E5] bg-white'
              }`}
            >
              <div className="flex items-center gap-[15px]">
                <div className={`p-[10px] rounded-full ${selectedMethod === 'apple-pay' ? 'bg-[#FFC219]' : 'bg-[#F5F5F5]'}`}>
                  <span className="text-[24px]">🍎</span>
                </div>
                <div className="flex-1 text-left">
                  <p className="font-['Poppins:Medium',sans-serif] text-[15px] text-black">Apple Pay</p>
                  <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#666]">Paiement rapide et sécurisé</p>
                </div>
                <div className={`size-[20px] rounded-full border-2 flex items-center justify-center ${
                  selectedMethod === 'apple-pay' ? 'border-[#FFC219]' : 'border-[#CCC]'
                }`}>
                  {selectedMethod === 'apple-pay' && <div className="size-[10px] rounded-full bg-[#FFC219]" />}
                </div>
              </div>
            </button>

            {/* Google Pay */}
            <button
              onClick={() => setSelectedMethod('google-pay')}
              className={`w-full p-[15px] rounded-[12px] border-2 transition-all ${
                selectedMethod === 'google-pay' 
                  ? 'border-[#FFC219] bg-[#FFF9E6] shadow-md' 
                  : 'border-[#E5E5E5] bg-white'
              }`}
            >
              <div className="flex items-center gap-[15px]">
                <div className={`p-[10px] rounded-full ${selectedMethod === 'google-pay' ? 'bg-[#FFC219]' : 'bg-[#F5F5F5]'}`}>
                  <span className="text-[24px]">🔍</span>
                </div>
                <div className="flex-1 text-left">
                  <p className="font-['Poppins:Medium',sans-serif] text-[15px] text-black">Google Pay</p>
                  <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#666]">Paiement rapide avec Google</p>
                </div>
                <div className={`size-[20px] rounded-full border-2 flex items-center justify-center ${
                  selectedMethod === 'google-pay' ? 'border-[#FFC219]' : 'border-[#CCC]'
                }`}>
                  {selectedMethod === 'google-pay' && <div className="size-[10px] rounded-full bg-[#FFC219]" />}
                </div>
              </div>
            </button>

            {/* PayPal */}
            <button
              onClick={() => setSelectedMethod('paypal')}
              className={`w-full p-[15px] rounded-[12px] border-2 transition-all ${
                selectedMethod === 'paypal' 
                  ? 'border-[#FFC219] bg-[#FFF9E6] shadow-md' 
                  : 'border-[#E5E5E5] bg-white'
              }`}
            >
              <div className="flex items-center gap-[15px]">
                <div className={`p-[10px] rounded-full ${selectedMethod === 'paypal' ? 'bg-[#FFC219]' : 'bg-[#F5F5F5]'}`}>
                  <Wallet className={`size-[24px] ${selectedMethod === 'paypal' ? 'text-white' : 'text-black'}`} />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-['Poppins:Medium',sans-serif] text-[15px] text-black">PayPal</p>
                  <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#666]">Payer avec votre compte PayPal</p>
                </div>
                <div className={`size-[20px] rounded-full border-2 flex items-center justify-center ${
                  selectedMethod === 'paypal' ? 'border-[#FFC219]' : 'border-[#CCC]'
                }`}>
                  {selectedMethod === 'paypal' && <div className="size-[10px] rounded-full bg-[#FFC219]" />}
                </div>
              </div>
            </button>
          </div>

          {/* New card details form */}
          {selectedMethod === 'new-card' && (
            <div className="space-y-[15px] animate-in fade-in duration-300">
              <p className="font-['Poppins:Medium',sans-serif] text-[16px] text-black">Informations de la carte</p>
              
              <div className="space-y-[12px]">
                <div>
                  <label className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#666] mb-[5px] block">
                    Numéro de carte <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={cardDetails.number}
                    onChange={handleCardNumberChange}
                    placeholder="1234 5678 9012 3456"
                    className="w-full px-[15px] py-[12px] border-[1.5px] border-[#E5E5E5] rounded-[8px] font-['Poppins:Regular',sans-serif] text-[14px] focus:outline-none focus:border-[#FFC219] transition-colors"
                  />
                </div>

                <div>
                  <label className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#666] mb-[5px] block">
                    Nom du titulaire <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={cardDetails.name}
                    onChange={(e) => setCardDetails({ ...cardDetails, name: e.target.value.toUpperCase() })}
                    placeholder="JEAN DUPONT"
                    className="w-full px-[15px] py-[12px] border-[1.5px] border-[#E5E5E5] rounded-[8px] font-['Poppins:Regular',sans-serif] text-[14px] focus:outline-none focus:border-[#FFC219] transition-colors uppercase"
                  />
                </div>

                <div className="flex gap-[12px]">
                  <div className="flex-1">
                    <label className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#666] mb-[5px] block">
                      Date d'expiration <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={cardDetails.expiry}
                      onChange={handleExpiryChange}
                      placeholder="MM/AA"
                      className="w-full px-[15px] py-[12px] border-[1.5px] border-[#E5E5E5] rounded-[8px] font-['Poppins:Regular',sans-serif] text-[14px] focus:outline-none focus:border-[#FFC219] transition-colors"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#666] mb-[5px] block">
                      CVV <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={cardDetails.cvv}
                      onChange={handleCvvChange}
                      placeholder="123"
                      className="w-full px-[15px] py-[12px] border-[1.5px] border-[#E5E5E5] rounded-[8px] font-['Poppins:Regular',sans-serif] text-[14px] focus:outline-none focus:border-[#FFC219] transition-colors"
                    />
                  </div>
                </div>

                {/* Save card option */}
                <div className="flex gap-[12px] items-center bg-[#F5F5F5] p-[12px] rounded-[8px]">
                  <input 
                    type="checkbox" 
                    id="save-card"
                    className="size-[20px] accent-[#FFC219] cursor-pointer" 
                  />
                  <label htmlFor="save-card" className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#666] cursor-pointer">
                    Enregistrer cette carte pour mes prochains achats
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Security info */}
          <div className="bg-[#F0F0F0] rounded-[8px] p-[12px] flex items-center gap-[10px]">
            <Lock className="size-[16px] text-[#666]" />
            <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#666]">
              Paiement 100% sécurisé via SSL
            </p>
          </div>
        </div>

        {/* Pay button */}
        <div className="relative shrink-0 w-full px-[20px] pb-[20px] pt-[10px] border-t border-[rgba(0,0,0,0.1)]">
          <button
            onClick={handlePayment}
            disabled={isProcessing}
            className="w-full bg-[#FFC219] hover:bg-[#FFD145] py-[15px] rounded-[10px] font-['Poppins:Medium',sans-serif] text-[16px] text-white shadow-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-[10px]"
          >
            {isProcessing ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Traitement en cours...</span>
              </>
            ) : (
              <>
                <Lock className="size-[18px]" />
                <span>Payer {total.toFixed(2)}€</span>
              </>
            )}
          </button>
        </div>
      </div>
      <div className="bg-black h-[5px] rounded-[100px] shrink-0 w-[134px]" />
    </div>
  );
}
