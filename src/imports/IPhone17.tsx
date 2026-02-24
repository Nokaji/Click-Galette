import svgPaths from "./svg-dh50y46vky";
import imgFrame17 from "figma:asset/68ac185c0d3c4a7ed5c8afecd61ed2e4f2c2080e.png";
import imgFrame18 from "figma:asset/5e547f54fadc03b9fd29c1364208636108e77c0c.png";
import imgMdiGift from "figma:asset/eada4029fcfa7a58b802815aaef81bffb6dab26e.png";

function Frame5() {
  return (
    <div className="h-[163px] relative shadow-[0px_5px_4px_0px_rgba(0,0,0,0.5)] shrink-0 w-[291px]">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgFrame18} />
    </div>
  );
}

function MaterialSymbolsSearch() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="material-symbols:search">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="material-symbols:search">
          <path d={svgPaths.p69a6700} fill="var(--fill-0, #727272)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame4() {
  return (
    <div className="h-[234px] relative shrink-0 w-full">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgFrame17} />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col gap-[10px] items-center justify-center pt-[60px] px-[44px] relative size-full">
          <Frame5 />
          <div className="bg-white content-stretch flex gap-[20px] items-center overflow-clip px-[10px] py-[5px] relative rounded-[5px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.15)] shrink-0 w-[342px]">
            <MaterialSymbolsSearch />
            <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#727272] text-[14px] text-center tracking-[0.7px] whitespace-nowrap">
              <p className="leading-[30px]">Rechercher une galette...</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center overflow-clip pt-[15px] relative shrink-0">
      <div className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[15px] text-black text-center tracking-[0.75px] w-[314px] whitespace-pre-wrap">
        <p className="mb-0">Bonjour Gourmand ! 🖐️</p>
        <p className="mb-0">&nbsp;</p>
        <p>{`Quelle galette va vous faire craquer aujourd'hui ?`}</p>
      </div>
    </div>
  );
}

function MdiGift() {
  return (
    <div className="relative shrink-0 size-[45px]" data-name="mdi:gift">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-[-22%] max-w-none size-[144%] top-[-22%]" src={imgMdiGift} />
      </div>
    </div>
  );
}

function MdiGift1() {
  return (
    <div className="relative shrink-0 size-[45px]" data-name="mdi:gift">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 45 45">
        <g id="mdi:gift">
          <path d={svgPaths.pc811f80} fill="var(--fill-0, #FFC219)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function LsiconBadgePromotionFilled() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name="lsicon:badge-promotion-filled">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g id="lsicon:badge-promotion-filled">
          <path clipRule="evenodd" d={svgPaths.p36324f00} fill="var(--fill-0, #FFC219)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[10px] items-center justify-center relative shrink-0 w-[314px]">
      <div className="bg-white content-stretch flex flex-col gap-[5px] items-center justify-center overflow-clip p-[10px] relative rounded-[5px] shadow-[0px_0px_4px_0px_rgba(0,0,0,0.15)] shrink-0 w-[100px]">
        <MdiGift />
        <p className="font-['Poppins:Medium',sans-serif] leading-[normal] min-w-full not-italic relative shrink-0 text-[10px] text-black text-center tracking-[0.5px] w-[min-content] whitespace-pre-wrap">La Complète Royal fais un carton !</p>
      </div>
      <div className="bg-white content-stretch flex flex-col gap-[5px] items-center justify-center overflow-clip p-[10px] relative rounded-[5px] shadow-[0px_0px_4px_0px_rgba(0,0,0,0.15)] shrink-0 w-[114px]">
        <MdiGift1 />
        <div className="font-['Poppins:Medium',sans-serif] leading-[normal] min-w-full not-italic relative shrink-0 text-[10px] text-black text-center tracking-[0.5px] w-[min-content] whitespace-pre-wrap">
          <p className="mb-0">Offre de fidélité</p>
          <p>2 galettes achetées, la 3ème offerte</p>
        </div>
      </div>
      <div className="bg-white content-stretch flex flex-col gap-[5px] h-[115px] items-center justify-center overflow-clip p-[10px] relative rounded-[5px] shadow-[0px_0px_4px_0px_rgba(0,0,0,0.15)] shrink-0 w-[100px]">
        <LsiconBadgePromotionFilled />
        <p className="font-['Poppins:Medium',sans-serif] leading-[normal] min-w-full not-italic relative shrink-0 text-[10px] text-black text-center tracking-[0.5px] w-[min-content] whitespace-pre-wrap">Avec la carte promotion, gagnez des réductions !</p>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0">
      <p className="font-['Poppins:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[20px] text-black text-center tracking-[1px]">À la une</p>
      <Frame2 />
    </div>
  );
}

function MaterialSymbolsChefHat() {
  return (
    <div className="relative shrink-0 size-[35px]" data-name="material-symbols:chef-hat">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 35 35">
        <g id="material-symbols:chef-hat">
          <path d={svgPaths.p2c690c80} fill="var(--fill-0, #FFC219)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex gap-[10px] items-center justify-center overflow-clip py-[8px] relative shrink-0">
      <MaterialSymbolsChefHat />
      <p className="font-['Poppins:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[15px] text-black text-center tracking-[0.75px]">Notre savoir faire</p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-center min-h-px min-w-px overflow-x-clip overflow-y-auto relative w-full">
      <Frame4 />
      <Frame6 />
      <Frame3 />
      <div className="bg-white content-stretch flex flex-col items-start overflow-clip p-[20px] relative rounded-[5px] shadow-[0px_0px_4px_0px_rgba(0,0,0,0.15)] shrink-0 w-[314px]">
        <Frame7 />
        <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12px] text-black tracking-[0.6px] w-[286px] whitespace-pre-wrap">{`Une pâte au blé noir 100% breton, de l'eau, du sel de Guérande et... un tour de main secret. Tournées à la demande sur nos billigs, nos galettes vous garantissent ce croustillant (le fameux "kraz") que seule la tradition peut offrir.`}</p>
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="h-[30px] relative shrink-0 w-[29px]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 29 30">
        <g id="Group">
          <path d={svgPaths.p18ffc700} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group1() {
  return (
    <div className="h-[30px] relative shrink-0 w-[28.087px]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28.0871 30">
        <g id="Group">
          <g id="Vector" />
          <path d={svgPaths.p3abf3800} fill="var(--fill-0, black)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Group2() {
  return (
    <div className="h-[31.877px] relative shrink-0 w-[30px]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 31.8772">
        <g id="Group">
          <g id="Vector" />
          <path d={svgPaths.p27581070} fill="var(--fill-0, black)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start min-h-px min-w-px overflow-clip relative w-full">
      <Frame1 />
      <div className="relative shrink-0 w-full" data-name="Navbar">
        <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-between px-[40px] py-[10px] relative w-full">
            <div className="content-stretch flex flex-col items-center justify-center overflow-clip py-[5px] relative shrink-0">
              <div className="content-stretch flex items-center overflow-clip px-[2px] relative shrink-0" data-name="Barmenu Button">
                <Group />
              </div>
              <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12px] text-black">Accueil</p>
            </div>
            <div className="content-stretch flex flex-col items-center justify-center overflow-clip py-[5px] relative shrink-0">
              <div className="content-stretch cursor-pointer flex items-center overflow-clip px-[2px] relative shrink-0" data-name="Barmenu Button">
                <Group1 />
              </div>
              <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12px] text-black">Commander</p>
            </div>
            <div className="content-stretch flex flex-col items-center justify-center overflow-clip py-[5px] relative shrink-0">
              <div className="content-stretch cursor-pointer flex items-center overflow-clip px-[2px] relative shrink-0" data-name="Barmenu Button">
                <Group2 />
              </div>
              <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12px] text-black">Compte</p>
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0.25)] border-solid border-t inset-0 pointer-events-none" />
      </div>
    </div>
  );
}

export default function IPhone() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[10px] items-center justify-center overflow-clip pb-[10px] relative rounded-[30px] size-full" data-name="iPhone 17">
      <Frame />
      <div className="bg-black h-[5px] rounded-[100px] shrink-0 w-[134px]" data-name="Home indicator" />
    </div>
  );
}