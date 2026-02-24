import { useState } from 'react';
import { Link } from 'react-router';
import { ChevronLeft, Mail } from 'lucide-react';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // En production, envoyer l'email de réinitialisation
    setIsSubmitted(true);
  };

  return (
    <div className="bg-gradient-to-br from-[#FFF9E6] to-white content-stretch flex flex-col gap-[10px] items-center justify-center overflow-clip py-[10px] relative size-full">
      <div className="content-stretch flex flex-[1_0_0] flex-col items-center min-h-px min-w-px overflow-clip relative w-full">
        {/* Back button */}
        <div className="absolute top-[20px] left-[20px] z-10">
          <Link to="/login" className="bg-white rounded-full p-[10px] shadow-md hover:shadow-lg transition-all">
            <ChevronLeft className="size-[24px] text-black" />
          </Link>
        </div>

        <div className="flex-[1_0_0] min-h-px min-w-px relative w-full">
          <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
            <div className="content-stretch flex flex-col gap-[25px] items-center justify-center px-[20px] py-[40px] relative w-full max-w-[340px]">
              {!isSubmitted ? (
                <>
                  {/* Icon */}
                  <div className="bg-gradient-to-br from-[#FFF9E6] to-[#FFE8A3] rounded-full p-[25px] shadow-lg">
                    <div className="text-[60px]">🔐</div>
                  </div>
                  
                  {/* Text content */}
                  <div className="space-y-[10px] text-center">
                    <p className="font-['Poppins:Bold',sans-serif] text-[24px] text-black">
                      Mot de passe oublié ?
                    </p>
                    <p className="font-['Poppins:Regular',sans-serif] text-[14px] text-[#666] px-[10px]">
                      Pas de problème ! Entrez votre email et nous vous enverrons un lien pour réinitialiser votre mot de passe.
                    </p>
                  </div>

                  {/* Email form */}
                  <form onSubmit={handleSubmit} className="w-full space-y-[20px]">
                    <div>
                      <label className="font-['Poppins:Medium',sans-serif] text-[14px] text-black mb-[8px] block">
                        Adresse email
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

                    <button 
                      type="submit"
                      className="w-full bg-[#FFC219] hover:bg-[#FFD145] border-2 border-[#FFC219] shadow-lg rounded-[12px] py-[16px] transition-all hover:shadow-xl"
                    >
                      <span className="font-['Poppins:Bold',sans-serif] text-[16px] text-white">Envoyer le lien</span>
                    </button>
                  </form>

                  {/* Back to login */}
                  <Link to="/login" className="font-['Poppins:Medium',sans-serif] text-[14px] text-[#FFC219] hover:text-[#FFD145] hover:underline flex items-center gap-[5px]">
                    <ChevronLeft className="size-[16px]" />
                    Retour à la connexion
                  </Link>
                </>
              ) : (
                <>
                  {/* Success state */}
                  <div className="bg-gradient-to-br from-[#E8F9E8] to-white rounded-full p-[25px] shadow-lg">
                    <div className="text-[60px]">✉️</div>
                  </div>
                  
                  <div className="space-y-[10px] text-center">
                    <p className="font-['Poppins:Bold',sans-serif] text-[24px] text-black">
                      Email envoyé ! 📧
                    </p>
                    <p className="font-['Poppins:Regular',sans-serif] text-[14px] text-[#666] px-[10px]">
                      Nous avons envoyé un lien de réinitialisation à <span className="font-['Poppins:Medium',sans-serif] text-black">{email}</span>
                    </p>
                    <p className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#999] px-[10px] pt-[10px]">
                      Vérifiez votre boîte de réception et vos spams. Le lien expire dans 1 heure.
                    </p>
                  </div>

                  <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-[15px] w-full">
                    <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#666] text-center mb-[10px]">
                      Vous n'avez pas reçu l'email ?
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="w-full bg-[#F5F5F5] hover:bg-[#E5E5E5] rounded-[8px] py-[10px] font-['Poppins:Medium',sans-serif] text-[13px] text-black transition-colors"
                    >
                      Renvoyer l'email
                    </button>
                  </div>

                  <Link to="/login" className="font-['Poppins:Medium',sans-serif] text-[14px] text-[#FFC219] hover:text-[#FFD145] hover:underline flex items-center gap-[5px]">
                    <ChevronLeft className="size-[16px]" />
                    Retour à la connexion
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="bg-black h-[5px] rounded-[100px] shrink-0 w-[134px]" />
    </div>
  );
}
