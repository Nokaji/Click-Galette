import svgPaths from "./svg-326znjtbyv";
type BarmenuButtonProps = {
  className?: string;
  icon?: "Basket" | "User" | "Home";
  state?: "Disabled" | "Activated";
};

function BarmenuButton({ className, icon = "Basket", state = "Disabled" }: BarmenuButtonProps) {
  const isActivatedAndIsBasketOrUserOrHome = state === "Activated" && ["Basket", "User", "Home"].includes(icon);
  const isBasketAndActivated = icon === "Basket" && state === "Activated";
  const isHomeAndActivated = icon === "Home" && state === "Activated";
  const isHomeAndDisabled = icon === "Home" && state === "Disabled";
  const isUserAndActivated = icon === "User" && state === "Activated";
  const isUserAndDisabled = icon === "User" && state === "Disabled";
  return (
    <div className={className || `content-stretch flex items-center px-[2px] relative ${isActivatedAndIsBasketOrUserOrHome ? "" : "cursor-pointer"}`}>
      <div className={`relative shrink-0 ${isHomeAndActivated ? "h-[30px] w-[29px]" : isHomeAndDisabled ? "h-[32px] w-[29px]" : isUserAndActivated ? "size-[30px]" : isUserAndDisabled ? "h-[31.877px] w-[30px]" : isBasketAndActivated ? "h-[26.069px] w-[28.09px]" : "h-[30px] w-[28.087px]"}`} data-name="Group">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox={isHomeAndActivated ? "0 0 29 30" : isHomeAndDisabled ? "0 0 29 32" : isUserAndActivated ? "0 0 30 30" : isUserAndDisabled ? "0 0 30 31.8772" : isBasketAndActivated ? "0 0 28.09 26.0685" : "0 0 28.0871 30"}>
          <g id="Group">
            {state === "Disabled" && ["Basket", "User", "Home"].includes(icon) && <g id="Vector" />}
            <path clipRule={isBasketAndActivated || isHomeAndDisabled ? "evenodd" : undefined} d={isHomeAndActivated ? svgPaths.p18ffc700 : isHomeAndDisabled ? svgPaths.p6bc00 : isUserAndActivated ? svgPaths.p3d1c4e00 : isUserAndDisabled ? svgPaths.p27581070 : isBasketAndActivated ? svgPaths.p2cd01480 : svgPaths.p3abf3800} fill="var(--fill-0, black)" fillRule={isBasketAndActivated || isHomeAndDisabled ? "evenodd" : undefined} id={isActivatedAndIsBasketOrUserOrHome ? "Vector" : "Vector_2"} />
          </g>
        </svg>
      </div>
    </div>
  );
}
type FrameProps = {
  className?: string;
  property1?: "Default" | "Variant2" | "Variant3";
};

function Frame({ className, property1 = "Default" }: FrameProps) {
  const isVariant3 = property1 === "Variant3";
  return (
    <div className={className || "content-stretch flex flex-col items-center justify-center py-[5px] relative"}>
      <BarmenuButton className="content-stretch cursor-pointer flex items-center overflow-clip px-[2px] relative shrink-0" icon={isVariant3 ? "User" : property1 === "Default" ? "Home" : undefined} />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12px] text-black">{isVariant3 ? "Compte" : property1 === "Variant2" ? "Commander" : "Accueil"}</p>
    </div>
  );
}

export default function Navbar({ className }: { className?: string }) {
  return (
    <div className={className || "relative w-[390px]"} data-name="Navbar">
      <div className="content-stretch flex items-center justify-between px-[40px] py-[10px] relative w-full">
        <Frame className="content-stretch flex flex-col items-center justify-center overflow-clip py-[5px] relative shrink-0" />
        <Frame className="content-stretch flex flex-col items-center justify-center overflow-clip py-[5px] relative shrink-0" property1="Variant2" />
        <Frame className="content-stretch flex flex-col items-center justify-center overflow-clip py-[5px] relative shrink-0" property1="Variant3" />
      </div>
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0.25)] border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}