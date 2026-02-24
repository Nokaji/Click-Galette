import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Mail, Lock, Eye, EyeOff, ChevronLeft } from 'lucide-react';
import imgFrame18 from "figma:asset/5e547f54fadc03b9fd29c1364208636108e77c0c.png";

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // En production, gérer l'authentification
    navigate('/account');
  };

  return (
    <div className="bg-gradient-to-br from-[#FFF9E6] to-white content-stretch flex flex-col gap-[10px] items-center justify-center overflow-clip py-[10px] relative size-full">
      <div className="content-stretch flex flex-[1_0_0] flex-col items-center min-h-px min-w-px overflow-clip relative w-full">
        {/* Back button */}
        <div className="absolute top-[20px] left-[20px] z-10">
          <Link to="/account" className="bg-white rounded-full p-[10px] shadow-md hover:shadow-lg transition-all">
            <ChevronLeft className="size-[24px] text-black" />
          </Link>
        </div>

        <div className="flex-[1_0_0] min-h-px min-w-px relative w-full">
          <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
            <div className="content-stretch flex flex-col gap-[25px] items-center justify-center px-[20px] py-[40px] relative w-full">
              {/* Logo */}
              <div className="mb-[10px]">
                <div className="h-[120px] w-[220px] relative shadow-lg rounded-[10px] overflow-hidden">
                  <img alt="Click & Galette" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgFrame18} />
                </div>
              </div>

              <div className="text-center mb-[5px]">
                <p className="font-['Poppins:Bold',sans-serif] text-[26px] text-black mb-[5px]">Bon retour ! 👋</p>
                <p className="font-['Poppins:Regular',sans-serif] text-[14px] text-[#666]">Connectez-vous pour commander vos galettes</p>
              </div>
              
              {/* Social login buttons */}
              <div className="space-y-[12px] w-full max-w-[340px]">
                <button className="w-full bg-white border-2 border-[#E5E5E5] rounded-[12px] shadow-sm p-[14px] flex items-center gap-[12px] justify-center hover:border-[#FFC219] hover:shadow-md transition-all">
                  <span className="text-[20px]">🔍</span>
                  <span className="font-['Poppins:Medium',sans-serif] text-[15px] text-[#414651]">Continuer avec Google</span>
                </button>
                
                <button className="w-full bg-black rounded-[12px] shadow-sm p-[14px] flex items-center gap-[12px] justify-center hover:bg-gray-800 transition-all">
                  <span className="text-[20px]">🍎</span>
                  <span className="font-['Poppins:Medium',sans-serif] text-[15px] text-white">Continuer avec Apple</span>
                </button>
              </div>

              {/* Divider */}
              <div className="relative w-full max-w-[340px]">
                <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-[#E5E5E5]" />
                <div className="relative bg-gradient-to-br from-[#FFF9E6] to-white w-[60px] mx-auto px-[10px]">
                  <p className="font-['Poppins:Regular',sans-serif] text-[14px] text-[#666] text-center">ou</p>
                </div>
              </div>

              {/* Login form */}
              <form onSubmit={handleLogin} className="space-y-[15px] w-full max-w-[340px]">
                <div>
                  <label className="font-['Poppins:Medium',sans-serif] text-[14px] text-black mb-[8px] block">
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-[15px] top-1/2 -translate-y-1/2 size-[20px] text-[#999]" />
                    <input 
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="votre.email@exemple.com"
                      className="w-full border-2 border-[#E5E5E5] rounded-[12px] pl-[45px] pr-[15px] py-[14px] font-['Poppins:Regular',sans-serif] text-[14px] focus:outline-none focus:border-[#FFC219] transition-colors" 
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="font-['Poppins:Medium',sans-serif] text-[14px] text-black mb-[8px] block">
                    Mot de passe
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-[15px] top-1/2 -translate-y-1/2 size-[20px] text-[#999]" />
                    <input 
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full border-2 border-[#E5E5E5] rounded-[12px] pl-[45px] pr-[45px] py-[14px] font-['Poppins:Regular',sans-serif] text-[14px] focus:outline-none focus:border-[#FFC219] transition-colors" 
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-[15px] top-1/2 -translate-y-1/2 text-[#999] hover:text-[#666]"
                    >
                      {showPassword ? <EyeOff className="size-[20px]" /> : <Eye className="size-[20px]" />}
                    </button>
                  </div>
                </div>

                <Link to="/forgot" className="font-['Poppins:Medium',sans-serif] text-[13px] text-[#FFC219] hover:text-[#FFD145] block text-right">
                  Mot de passe oublié ?
                </Link>

                <button 
                  type="submit"
                  className="w-full bg-[#FFC219] hover:bg-[#FFD145] border-2 border-[#FFC219] shadow-lg rounded-[12px] py-[16px] transition-all hover:shadow-xl"
                >
                  <span className="font-['Poppins:Bold',sans-serif] text-[16px] text-white">Se connecter</span>
                </button>
              </form>

              {/* Sign up link */}
              <div className="flex gap-[8px] items-center justify-center">
                <p className="font-['Poppins:Regular',sans-serif] text-[14px] text-[#666]">Pas encore de compte ?</p>
                <Link to="/signup" className="font-['Poppins:Medium',sans-serif] text-[14px] text-[#FFC219] hover:text-[#FFD145] hover:underline">
                  S'inscrire
                </Link>
              </div>

              {/* Info message */}
              <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-[12px] w-full max-w-[340px]">
                <p className="font-['Poppins:Regular',sans-serif] text-[11px] text-[#666] text-center">
                  🔒 Vos données sont sécurisées et protégées
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-black h-[5px] rounded-[100px] shrink-0 w-[134px]" />
    </div>
  );
}
