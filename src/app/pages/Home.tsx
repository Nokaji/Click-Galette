import { Link } from 'react-router';
import { ShoppingBag, Truck, Clock, Star, Gift, Sparkles, ChevronRight, MapPin, Users, TrendingUp, Heart, Zap, Award } from 'lucide-react';
import imgFrame17 from "figma:asset/68ac185c0d3c4a7ed5c8afecd61ed2e4f2c2080e.png";
import imgFrame18 from "figma:asset/5e547f54fadc03b9fd29c1364208636108e77c0c.png";
import BottomNav from '../components/BottomNav';

const popularDishes = [
  { id: 1, name: 'La Complète Royal', price: '9.50€', rating: 4.9, sales: '250+', emoji: '🥚', tags: ['Populaire', 'Best-seller'] },
  { id: 2, name: 'La Forestière', price: '10.00€', rating: 4.8, sales: '180+', emoji: '🍄', tags: ['Chef recommande'] },
  { id: 3, name: 'La Bretonne', price: '8.50€', rating: 4.7, sales: '220+', emoji: '🧀', tags: ['Traditionnelle'] },
];

const testimonials = [
  { id: 1, name: 'Marie L.', rating: 5, text: 'Les meilleures galettes de Quimper ! Livraison rapide et toujours chaudes 🔥', date: 'Il y a 2 jours', avatar: '👩' },
  { id: 2, name: 'Thomas R.', rating: 5, text: 'Le service de livraison par drone est incroyable ! En 10 minutes c\'est chez moi 🚁', date: 'Il y a 5 jours', avatar: '👨' },
  { id: 3, name: 'Sophie M.', rating: 5, text: 'Authentique et délicieux. On retrouve le vrai goût de la Bretagne !', date: 'Il y a 1 semaine', avatar: '👩‍🦰' },
];

const quickActions = [
  { label: 'Commander', icon: ShoppingBag, link: '/menu', color: 'from-[#FFC219] to-[#FFD145]', emoji: '🛍️' },
  { label: 'Mes commandes', icon: Clock, link: '/orders', color: 'from-[#52FB1E] to-[#3DD916]', emoji: '📦' },
  { label: 'Promotions', icon: Gift, link: '/promo', color: 'from-[#FF6B6B] to-[#FF5252]', emoji: '🎁' },
  { label: 'Favoris', icon: Heart, link: '/menu', color: 'from-[#FF69B4] to-[#FF1493]', emoji: '❤️' },
];

export default function Home() {
  return (
    <div className="bg-[#F8F8F8] content-stretch flex flex-col gap-[10px] items-center justify-center overflow-clip py-[10px] relative size-full">
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start min-h-px min-w-px overflow-clip relative w-full">
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-center min-h-px min-w-px overflow-x-clip overflow-y-auto relative w-full pb-[20px]">
          {/* Header with logo and gradient */}
          <div className="relative shrink-0 w-full bg-gradient-to-br from-[#FFC219] via-[#FFD145] to-[#FFC219] pt-[50px] pb-[30px] px-[20px] shadow-lg">
            <div className="absolute top-0 right-0 w-[150px] h-[150px] bg-white opacity-10 rounded-full -mr-[75px] -mt-[75px]" />
            <div className="absolute bottom-0 left-0 w-[120px] h-[120px] bg-white opacity-10 rounded-full -ml-[60px] -mb-[60px]" />
            
            <div className="relative z-10 flex flex-col items-center">
              {/* Logo */}
              <div className="mb-[20px]">
                <img 
                  alt="Click & Galette" 
                  className="h-[120px] w-auto drop-shadow-2xl" 
                  src={imgFrame18} 
                />
              </div>

              {/* Welcome message */}
              <div className="text-center mb-[20px]">
                <p className="font-['Poppins:Bold',sans-serif] text-[22px] text-white mb-[5px]">
                  Bonjour Gourmand ! 👋
                </p>
                <p className="font-['Poppins:Regular',sans-serif] text-[14px] text-white/90">
                  Quelle galette va vous faire craquer aujourd'hui ?
                </p>
              </div>

              {/* Search bar */}
              <Link 
                to="/menu"
                className="bg-white/95 backdrop-blur-sm flex items-center gap-[15px] px-[20px] py-[14px] rounded-[12px] shadow-lg hover:shadow-xl transition-all w-full max-w-[340px]"
              >
                <div className="text-[20px]">🔍</div>
                <p className="font-['Poppins:Regular',sans-serif] text-[14px] text-[#999] flex-1">
                  Rechercher une galette...
                </p>
              </Link>
            </div>
          </div>

          {/* Quick stats */}
          <div className="px-[20px] w-full -mt-[30px] relative z-20">
            <div className="grid grid-cols-3 gap-[10px] w-full max-w-[340px]">
              <div className="bg-white rounded-[12px] p-[12px] text-center shadow-lg border border-[#E5E5E5]">
                <div className="flex justify-center mb-[5px]">
                  <div className="bg-gradient-to-br from-[#FFF9E6] to-[#FFE8A3] rounded-full p-[8px]">
                    <Users className="size-[20px] text-[#FFC219]" />
                  </div>
                </div>
                <p className="font-['Poppins:Bold',sans-serif] text-[18px] text-black">2.5K+</p>
                <p className="font-['Poppins:Regular',sans-serif] text-[10px] text-[#666]">Clients</p>
              </div>
              <div className="bg-white rounded-[12px] p-[12px] text-center shadow-lg border border-[#E5E5E5]">
                <div className="flex justify-center mb-[5px]">
                  <div className="bg-gradient-to-br from-[#FFF9E6] to-[#FFE8A3] rounded-full p-[8px]">
                    <Star className="size-[20px] text-[#FFC219] fill-[#FFC219]" />
                  </div>
                </div>
                <p className="font-['Poppins:Bold',sans-serif] text-[18px] text-black">4.9</p>
                <p className="font-['Poppins:Regular',sans-serif] text-[10px] text-[#666]">Note</p>
              </div>
              <div className="bg-white rounded-[12px] p-[12px] text-center shadow-lg border border-[#E5E5E5]">
                <div className="flex justify-center mb-[5px]">
                  <div className="bg-gradient-to-br from-[#FFF9E6] to-[#FFE8A3] rounded-full p-[8px]">
                    <Clock className="size-[20px] text-[#FFC219]" />
                  </div>
                </div>
                <p className="font-['Poppins:Bold',sans-serif] text-[18px] text-black">15min</p>
                <p className="font-['Poppins:Regular',sans-serif] text-[10px] text-[#666]">Préparation</p>
              </div>
            </div>
          </div>

          {/* Quick actions */}
          <div className="px-[20px] w-full">
            <div className="grid grid-cols-4 gap-[10px] w-full max-w-[340px]">
              {quickActions.map((action, index) => {
                const Icon = action.icon;
                return (
                  <Link
                    key={index}
                    to={action.link}
                    className="flex flex-col items-center gap-[8px] group"
                  >
                    <div className={`bg-gradient-to-br ${action.color} rounded-[15px] p-[15px] shadow-md group-hover:shadow-lg transition-all group-hover:scale-105`}>
                      <div className="text-[28px]">{action.emoji}</div>
                    </div>
                    <p className="font-['Poppins:Medium',sans-serif] text-[11px] text-[#666] text-center">
                      {action.label}
                    </p>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Promo banner */}
          <div className="px-[20px] w-full">
            <div className="bg-gradient-to-r from-[#FF6B6B] to-[#FF5252] rounded-[15px] p-[20px] shadow-lg relative overflow-hidden w-full max-w-[340px]">
              <div className="absolute top-0 right-0 w-[100px] h-[100px] bg-white opacity-20 rounded-full -mr-[50px] -mt-[50px]" />
              <div className="absolute bottom-0 left-0 w-[80px] h-[80px] bg-white opacity-20 rounded-full -ml-[40px] -mb-[40px]" />
              <div className="relative z-10">
                <div className="flex items-center gap-[10px] mb-[8px]">
                  <Sparkles className="size-[24px] text-white" />
                  <p className="font-['Poppins:Bold',sans-serif] text-[16px] text-white">Offre Spéciale du Jour</p>
                </div>
                <p className="font-['Poppins:Regular',sans-serif] text-[13px] text-white mb-[12px]">
                  Code <span className="bg-white/20 px-[8px] py-[2px] rounded-[6px] font-['Poppins:Bold',sans-serif]">GALETTE10</span> = -10% sur votre commande ! 🎉
                </p>
                <Link to="/menu" className="inline-flex items-center gap-[8px] bg-white text-[#FF5252] px-[15px] py-[8px] rounded-[10px] font-['Poppins:Bold',sans-serif] text-[13px] shadow-md hover:shadow-lg transition-all">
                  J'en profite !
                  <ChevronRight className="size-[16px]" />
                </Link>
              </div>
            </div>
          </div>

          {/* Popular dishes */}
          <div className="content-stretch flex flex-col items-start px-[20px] relative shrink-0 w-full">
            <div className="flex items-center justify-between w-full max-w-[340px] mb-[15px]">
              <div className="flex items-center gap-[8px]">
                <TrendingUp className="size-[24px] text-[#FFC219]" />
                <p className="font-['Poppins:Bold',sans-serif] text-[18px] text-black">Les plus populaires</p>
              </div>
              <Link to="/menu" className="text-[#FFC219] font-['Poppins:Medium',sans-serif] text-[13px] flex items-center gap-[5px] hover:text-[#FFD145]">
                Voir tout
                <ChevronRight className="size-[16px]" />
              </Link>
            </div>
            <div className="space-y-[12px] w-full max-w-[340px]">
              {popularDishes.map((dish) => (
                <Link 
                  key={dish.id}
                  to="/menu"
                  className="bg-white flex items-center gap-[15px] p-[15px] rounded-[15px] shadow-md hover:shadow-lg transition-all border-2 border-transparent hover:border-[#FFC219] group"
                >
                  <div className="bg-gradient-to-br from-[#FFF9E6] to-[#FFE8A3] rounded-[12px] size-[65px] flex items-center justify-center text-[36px] group-hover:scale-110 transition-transform">
                    {dish.emoji}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-[6px] mb-[4px]">
                      <p className="font-['Poppins:Bold',sans-serif] text-[15px] text-black">{dish.name}</p>
                    </div>
                    <div className="flex items-center gap-[8px] mb-[6px]">
                      <div className="flex items-center gap-[3px]">
                        <Star className="size-[14px] text-[#FFC219] fill-[#FFC219]" />
                        <span className="font-['Poppins:Bold',sans-serif] text-[12px] text-black">{dish.rating}</span>
                      </div>
                      <span className="text-[#CCC]">•</span>
                      <span className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#666]">{dish.sales} vendues</span>
                    </div>
                    <div className="flex gap-[5px]">
                      {dish.tags.map((tag, idx) => (
                        <span key={idx} className="bg-[#FFF9E6] text-[#FFC219] px-[8px] py-[2px] rounded-[6px] text-[10px] font-['Poppins:Medium',sans-serif]">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <p className="font-['Poppins:Bold',sans-serif] text-[18px] text-[#FFC219] mb-[4px]">{dish.price}</p>
                    <div className="bg-[#FFC219] rounded-full p-[6px] group-hover:scale-110 transition-transform">
                      <ShoppingBag className="size-[16px] text-white" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Delivery options */}
          <div className="content-stretch flex flex-col items-start px-[20px] relative shrink-0 w-full">
            <div className="flex items-center gap-[8px] mb-[15px]">
              <Zap className="size-[24px] text-[#FFC219]" />
              <p className="font-['Poppins:Bold',sans-serif] text-[18px] text-black">Nos modes de livraison</p>
            </div>
            <div className="grid grid-cols-2 gap-[12px] w-full max-w-[340px]">
              <div className="bg-white rounded-[15px] p-[18px] shadow-md hover:shadow-lg transition-all border border-[#E5E5E5] hover:border-[#FFC219] text-center group">
                <div className="bg-gradient-to-br from-[#FFF9E6] to-[#FFE8A3] rounded-full p-[15px] inline-flex mb-[12px] group-hover:scale-110 transition-transform">
                  <Truck className="size-[28px] text-[#FFC219]" />
                </div>
                <p className="font-['Poppins:Bold',sans-serif] text-[14px] text-black mb-[4px]">Livraison</p>
                <p className="font-['Poppins:Regular',sans-serif] text-[11px] text-[#666] mb-[6px]">À partir de 3€</p>
                <div className="bg-[#52FB1E]/10 text-[#52FB1E] px-[8px] py-[2px] rounded-[6px] text-[10px] font-['Poppins:Bold',sans-serif] inline-block">
                  Populaire
                </div>
              </div>
              <div className="bg-gradient-to-br from-[#FFC219] to-[#FFD145] rounded-[15px] p-[18px] shadow-md hover:shadow-lg transition-all text-center group relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-white text-[#FFC219] text-[10px] font-['Poppins:Bold',sans-serif] px-[8px] py-[2px] rounded-bl-[8px]">
                  NOUVEAU
                </div>
                <div className="bg-white rounded-full p-[15px] inline-flex mb-[12px] group-hover:scale-110 transition-transform">
                  <div className="text-[28px]">🚁</div>
                </div>
                <p className="font-['Poppins:Bold',sans-serif] text-[14px] text-white mb-[4px]">Drone Express</p>
                <p className="font-['Poppins:Regular',sans-serif] text-[11px] text-white/90 mb-[6px]">En 10 minutes ⚡</p>
                <div className="bg-white/20 text-white px-[8px] py-[2px] rounded-[6px] text-[10px] font-['Poppins:Bold',sans-serif] inline-block">
                  Ultra rapide
                </div>
              </div>
              <div className="bg-white rounded-[15px] p-[18px] shadow-md hover:shadow-lg transition-all border border-[#E5E5E5] hover:border-[#FFC219] text-center group">
                <div className="bg-gradient-to-br from-[#FFF9E6] to-[#FFE8A3] rounded-full p-[15px] inline-flex mb-[12px] group-hover:scale-110 transition-transform">
                  <Clock className="size-[28px] text-[#FFC219]" />
                </div>
                <p className="font-['Poppins:Bold',sans-serif] text-[14px] text-black mb-[4px]">À emporter</p>
                <p className="font-['Poppins:Regular',sans-serif] text-[11px] text-[#666] mb-[6px]">Prêt en 15 min</p>
                <div className="bg-[#FFC219]/10 text-[#FFC219] px-[8px] py-[2px] rounded-[6px] text-[10px] font-['Poppins:Bold',sans-serif] inline-block">
                  Économique
                </div>
              </div>
              <div className="bg-white rounded-[15px] p-[18px] shadow-md hover:shadow-lg transition-all border border-[#E5E5E5] hover:border-[#FFC219] text-center group">
                <div className="bg-gradient-to-br from-[#FFF9E6] to-[#FFE8A3] rounded-full p-[15px] inline-flex mb-[12px] group-hover:scale-110 transition-transform">
                  <MapPin className="size-[28px] text-[#FFC219]" />
                </div>
                <p className="font-['Poppins:Bold',sans-serif] text-[14px] text-black mb-[4px]">Sur place</p>
                <p className="font-['Poppins:Regular',sans-serif] text-[11px] text-[#666] mb-[6px]">Service à table</p>
                <div className="bg-[#FF69B4]/10 text-[#FF69B4] px-[8px] py-[2px] rounded-[6px] text-[10px] font-['Poppins:Bold',sans-serif] inline-block">
                  Ambiance
                </div>
              </div>
            </div>
          </div>

          {/* Testimonials */}
          <div className="content-stretch flex flex-col items-start px-[20px] relative shrink-0 w-full">
            <div className="flex items-center gap-[8px] mb-[15px]">
              <Award className="size-[24px] text-[#FFC219]" />
              <p className="font-['Poppins:Bold',sans-serif] text-[18px] text-black">Ils nous font confiance</p>
            </div>
            <div className="space-y-[12px] w-full max-w-[340px]">
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="bg-white rounded-[15px] p-[16px] shadow-md border border-[#E5E5E5]">
                  <div className="flex items-start gap-[12px] mb-[10px]">
                    <div className="bg-gradient-to-br from-[#FFF9E6] to-[#FFE8A3] rounded-full size-[45px] flex items-center justify-center text-[24px]">
                      {testimonial.avatar}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-[4px]">
                        <p className="font-['Poppins:Bold',sans-serif] text-[14px] text-black">{testimonial.name}</p>
                        <div className="flex items-center gap-[2px]">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="size-[13px] text-[#FFC219] fill-[#FFC219]" />
                          ))}
                        </div>
                      </div>
                      <p className="font-['Poppins:Regular',sans-serif] text-[11px] text-[#999]">{testimonial.date}</p>
                    </div>
                  </div>
                  <p className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#666] leading-relaxed">{testimonial.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Our expertise */}
          <div className="px-[20px] w-full">
            <div className="bg-gradient-to-br from-[#FFF9E6] to-white rounded-[15px] p-[20px] shadow-md border-2 border-[#FFC219] w-full max-w-[340px]">
              <div className="flex items-center gap-[12px] mb-[12px]">
                <div className="bg-[#FFC219] rounded-full p-[10px]">
                  <div className="text-[24px]">👨‍🍳</div>
                </div>
                <p className="font-['Poppins:Bold',sans-serif] text-[16px] text-black">Notre savoir-faire</p>
              </div>
              <p className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#666] leading-relaxed">
                Une pâte au blé noir 100% breton, de l'eau, du sel de Guérande et... un tour de main secret. Tournées à la demande sur nos billigs, nos galettes vous garantissent ce croustillant (le fameux "kraz") que seule la tradition peut offrir. 🥞
              </p>
            </div>
          </div>

          {/* CTA Button */}
          <div className="px-[20px] w-full mb-[10px]">
            <Link
              to="/menu"
              className="flex items-center justify-center gap-[12px] bg-gradient-to-r from-[#FFC219] to-[#FFD145] hover:from-[#FFD145] hover:to-[#FFC219] py-[16px] rounded-[15px] font-['Poppins:Bold',sans-serif] text-[17px] text-white shadow-lg hover:shadow-xl transition-all w-full max-w-[340px] group"
            >
              <ShoppingBag className="size-[22px] group-hover:scale-110 transition-transform" />
              <span>Découvrir notre menu</span>
              <ChevronRight className="size-[22px] group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
        <BottomNav active="home" />
      </div>
      <div className="bg-black h-[5px] rounded-[100px] shrink-0 w-[134px]" />
    </div>
  );
}
