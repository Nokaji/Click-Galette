import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { ChevronLeft, Chrome, Facebook, Figma } from "lucide-react";

export default function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    acceptTerms: false,
  });

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.acceptTerms) {
      alert("Veuillez accepter les conditions d'utilisation");
      return;
    }
    navigate("/account");
  };

  return (
    <div className="bg-gradient-to-b from-[#FFF9E6] to-white flex size-full flex-col items-center gap-[10px] overflow-clip py-[10px]">
      <div className="flex min-h-px min-w-px flex-[1_0_0] flex-col items-start overflow-clip relative w-full">
        <div className="h-[30px] w-full shrink-0" />

        <div className="border-b border-[rgba(0,0,0,0.15)] h-[58px] w-full pb-px">
          <div className="flex h-[57px] items-center justify-center px-[20px]">
            <div className="flex w-full items-center justify-between">
              <Link to="/account" className="block size-[24px]">
                <ChevronLeft className="size-[24px] text-black stroke-[1.75]" />
              </Link>
              <p className="font-['Poppins:Medium',sans-serif] text-[36px] leading-[normal] text-black">
                Inscription
              </p>
              <div className="w-[24px]" />
            </div>
          </div>
        </div>

        <div className="flex min-h-px min-w-px flex-[1_0_0] flex-col items-center justify-center gap-[10px] overflow-clip px-[15px] py-[62px] w-full">
          <div className="flex flex-col items-center justify-center gap-[10px] text-[#0A3749]">
            <p className="font-['Nunito:Medium',sans-serif] text-[22px] leading-[normal]">
              Rejoignez-nous ! 🎉
            </p>
            <p className="w-[360px] max-w-full text-center font-['Nunito:Medium',sans-serif] text-[14px] leading-[normal]">
              Créez votre compte pour profiter de nos galettes
            </p>
          </div>

          <div className="w-full px-[20px] max-w-[368px] space-y-[20px]">
            <button
              type="button"
              className="w-full rounded-[8px] border border-[#D5D7DA] bg-white px-[16px] py-[10px] shadow-[0px_1px_2px_0px_rgba(10,13,18,0.05)]"
            >
              <span className="flex items-center justify-center gap-[12px] font-['Inter:Semi_Bold',sans-serif] text-[16px] leading-[24px] text-[#414651]">
                <Chrome className="size-[24px]" />
                S’inscrire avec Google
              </span>
            </button>

            <button
              type="button"
              className="w-full rounded-[8px] bg-black px-[16px] py-[10px] shadow-[0px_1px_2px_0px_rgba(10,13,18,0.05)]"
            >
              <span className="flex items-center justify-center gap-[12px] font-['Inter:Semi_Bold',sans-serif] text-[16px] leading-[24px] text-white">
                <Figma className="size-[24px]" />
                S’inscrire avec Figma
              </span>
            </button>

            <button
              type="button"
              className="w-full rounded-[8px] bg-[#1877F2] px-[16px] py-[10px] shadow-[0px_1px_2px_0px_rgba(10,13,18,0.05)]"
            >
              <span className="flex items-center justify-center gap-[12px] font-['Inter:Semi_Bold',sans-serif] text-[16px] leading-[24px] text-white">
                <Facebook className="size-[24px]" />
                S’inscrire avec Facebook
              </span>
            </button>
          </div>

          <div className="w-full max-w-[360px] flex items-center gap-[10px]">
            <div className="h-px bg-black/70 flex-1" />
            <span className="bg-white px-[10px] font-['Inter:Regular',sans-serif] text-[44px] leading-[normal] text-black">
              ou
            </span>
            <div className="h-px bg-black/70 flex-1" />
          </div>

          <form
            onSubmit={handleSignup}
            className="w-full px-[20px] max-w-[368px] space-y-[5px]"
          >
            <div className="flex items-center gap-[10px]">
              <div className="flex-1">
                <label
                  htmlFor="firstName"
                  className="mb-[6px] block font-['Nunito:Medium',sans-serif] text-[14px] leading-[normal] text-[#0A3749]"
                >
                  Prénom
                </label>
                <input
                  id="firstName"
                  type="text"
                  value={formData.firstName}
                  onChange={(e) =>
                    setFormData({ ...formData, firstName: e.target.value })
                  }
                  className="h-[40px] w-full rounded-[6px] border border-black/30 bg-white px-[10px] text-[#0A3749] outline-none focus:border-[#0071CE]"
                  required
                />
              </div>

              <div className="flex-1">
                <label
                  htmlFor="lastName"
                  className="mb-[6px] block font-['Nunito:Medium',sans-serif] text-[14px] leading-[normal] text-[#0A3749]"
                >
                  Nom
                </label>
                <input
                  id="lastName"
                  type="text"
                  value={formData.lastName}
                  onChange={(e) =>
                    setFormData({ ...formData, lastName: e.target.value })
                  }
                  className="h-[40px] w-full rounded-[6px] border border-black/30 bg-white px-[10px] text-[#0A3749] outline-none focus:border-[#0071CE]"
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-[6px] block font-['Nunito:Medium',sans-serif] text-[14px] leading-[normal] text-[#0A3749]"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="h-[40px] w-full rounded-[6px] border border-black/30 bg-white px-[10px] text-[#0A3749] outline-none focus:border-[#0071CE]"
                required
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-[6px] block font-['Nunito:Medium',sans-serif] text-[14px] leading-[normal] text-[#0A3749]"
              >
                Mot de passe
              </label>
              <input
                id="password"
                type="password"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                className="h-[40px] w-full rounded-[6px] border border-black/30 bg-white px-[10px] text-[#0A3749] outline-none focus:border-[#0071CE]"
                required
              />
            </div>

            <label className="pt-[8px] flex items-start gap-[12px] cursor-pointer">
              <input
                type="checkbox"
                checked={formData.acceptTerms}
                onChange={(e) =>
                  setFormData({ ...formData, acceptTerms: e.target.checked })
                }
                className="mt-[2px] size-[24px] shrink-0 appearance-none rounded-[3px] border border-black/60 bg-white checked:bg-[#FFC219] checked:border-[#FFC219]"
              />
              <p className="font-['Nunito:Medium',sans-serif] text-[16px] leading-[normal] text-black">
                J&apos;accepte les{" "}
                <Link to="/about" className="text-[#0047FF] underline">
                  conditions d&apos;utilisation
                </Link>{" "}
                et la{" "}
                <Link to="/about" className="text-[#0047FF] underline">
                  politique de confidentialité
                </Link>
                .
              </p>
            </label>

            <div className="pt-[10px] flex justify-center">
              <button
                type="submit"
                className="rounded-[8px] border border-[#FFC219] bg-[#FFC219] px-[18px] py-[8px] shadow-[0px_1px_2px_0px_rgba(10,13,18,0.05)]"
              >
                <span className="font-['Inter:Semi_Bold',sans-serif] text-[14px] leading-[20px] text-white">
                  S’inscrire
                </span>
              </button>
            </div>
          </form>

          <div className="flex items-center gap-[10px] text-[16px]">
            <p className="font-['Nunito:Medium',sans-serif] text-[#0A3749]">
              Vous avez un compte ?
            </p>
            <Link
              to="/login"
              className="font-['Poppins:Medium',sans-serif] text-[#0071CE] underline"
            >
              Connectez-vous
            </Link>
          </div>
        </div>
      </div>

      <div className="h-[5px] w-[134px] shrink-0 rounded-[100px] bg-black" />
    </div>
  );
}
