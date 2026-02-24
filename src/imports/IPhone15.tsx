import svgPaths from "./svg-8qmkth97l9";
import imgText1 from "figma:asset/5e547f54fadc03b9fd29c1364208636108e77c0c.png";
import imgFrame4 from "figma:asset/1f1eab12ff7f533d9a196357f1d20e357f425b17.png";

function Frame2() {
  return (
    <div className="relative shrink-0 size-[300px]">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgFrame4} />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col font-['Luckiest_Guy:Regular',sans-serif] gap-[20px] items-center justify-center leading-[normal] not-italic overflow-clip relative shrink-0 text-center whitespace-pre-wrap">
      <p className="relative shrink-0 text-[20px] text-black tracking-[1px] w-[174px]">Chargement en cours...</p>
      <p className="relative shrink-0 text-[#ffc219] text-[40px] tracking-[2px] w-[174px]">60%</p>
    </div>
  );
}

function WeuiArrowFilled() {
  return (
    <div className="h-[38px] relative shrink-0 w-[19px]" data-name="weui:arrow-filled">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 38">
        <g id="weui:arrow-filled">
          <path clipRule="evenodd" d={svgPaths.p3b99600} fill="var(--fill-0, #FFC219)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[50px] items-center justify-center min-h-px min-w-px overflow-clip py-[50px] relative w-full">
      <div className="h-[148px] relative shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 w-[284px]" data-name="Text 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgText1} />
      </div>
      <Frame2 />
      <Frame3 />
      <WeuiArrowFilled />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px overflow-clip relative w-full">
      <Frame1 />
    </div>
  );
}

export default function IPhone() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[10px] items-center justify-center overflow-clip py-[10px] relative rounded-[30px] size-full" data-name="iPhone 15">
      <Frame />
      <div className="bg-black h-[5px] rounded-[100px] shrink-0 w-[134px]" data-name="Home indicator" />
    </div>
  );
}