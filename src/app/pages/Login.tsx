import { type FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router";
import { ChevronLeft, Chrome, Facebook, Figma } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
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
                Connexion
              </p>
              <div className="w-[24px]" />
            </div>
          </div>
        </div>

        <div className="flex min-h-px min-w-px flex-[1_0_0] flex-col items-center justify-center gap-[30px] overflow-clip px-[15px] py-[62px] w-full">
          <div className="flex flex-col items-center justify-center gap-[10px] text-[#0A3749]">
            <p className="font-['Nunito:Medium',sans-serif] text-[22px] leading-[normal]">
              Bon retour ! 👋
            </p>
            <p className="w-[360px] max-w-full text-center font-['Nunito:Medium',sans-serif] text-[14px] leading-[normal]">
              Connectez-vous pour commander vos galettes
            </p>
          </div>

          <div className="w-full px-[20px] max-w-[368px] space-y-[20px]">
            <button
              type="button"
              className="w-full rounded-[8px] border border-[#D5D7DA] bg-white px-[16px] py-[10px] shadow-[0px_1px_2px_0px_rgba(10,13,18,0.05)]"
            >
              <span className="flex items-center justify-center gap-[12px] font-['Inter:Semi_Bold',sans-serif] text-[16px] leading-[24px] text-[#414651]">
                <Chrome className="size-[24px]" />
                Se connecter avec Google
              </span>
            </button>
            <button
              type="button"
              className="w-full rounded-[8px] bg-black px-[16px] py-[10px] shadow-[0px_1px_2px_0px_rgba(10,13,18,0.05)]"
            >
              <span className="flex items-center justify-center gap-[12px] font-['Inter:Semi_Bold',sans-serif] text-[16px] leading-[24px] text-white">
                <Figma className="size-[24px]" />
                Se connecter avec Figma
              </span>
            </button>
            <button
              type="button"
              className="w-full rounded-[8px] bg-[#1877F2] px-[16px] py-[10px] shadow-[0px_1px_2px_0px_rgba(10,13,18,0.05)]"
            >
              <span className="flex items-center justify-center gap-[12px] font-['Inter:Semi_Bold',sans-serif] text-[16px] leading-[24px] text-white">
                <Facebook className="size-[24px]" />
                Se connecter avec Facebook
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
            onSubmit={handleLogin}
            className="w-full px-[20px] max-w-[368px] space-y-[10px]"
          >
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
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-[40px] w-full rounded-[6px] border border-black/30 bg-white px-[10px] text-[#0A3749] outline-none focus:border-[#0071CE]"
                required
              />
            </div>

            <div className="pt-[4px]">
              <Link
                to="/forgot-password"
                className="font-['Poppins:Medium',sans-serif] text-[15px] leading-[normal] text-[#0071CE] underline"
              >
                Mot de passe oublié ?
              </Link>
            </div>

            <div className="pt-[16px] flex justify-center">
              <button
                type="submit"
                className="rounded-[8px] border border-[#FFC219] bg-[#FFC219] px-[18px] py-[8px] shadow-[0px_1px_2px_0px_rgba(10,13,18,0.05)]"
              >
                <span className="font-['Inter:Semi_Bold',sans-serif] text-[14px] leading-[20px] text-white">
                  Se connecter
                </span>
              </button>
            </div>
          </form>

          <div className="flex items-center gap-[10px] text-[16px]">
            <p className="font-['Nunito:Medium',sans-serif] text-[#0A3749]">
              Pas de compte ?
            </p>
            <Link
              to="/signup"
              className="font-['Poppins:Medium',sans-serif] text-[#0071CE] underline"
            >
              Inscrivez-vous
            </Link>
          </div>
        </div>
      </div>

      <div className="h-[5px] w-[134px] shrink-0 rounded-[100px] bg-black" />
    </div>
  );
}
