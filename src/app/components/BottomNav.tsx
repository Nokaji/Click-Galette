import { Link } from 'react-router';
import svgPaths from "../../imports/svg-326znjtbyv";

type NavItem = 'home' | 'order' | 'account';

export default function BottomNav({ active }: { active: NavItem }) {
  return (
    <div className="relative shrink-0 w-full border-t border-[rgba(0,0,0,0.25)]">
      <div className="content-stretch flex items-center justify-between px-[40px] py-[10px] relative w-full">
        <Link to="/" className="content-stretch flex flex-col items-center justify-center py-[5px] relative shrink-0">
          <div className="content-stretch flex items-center px-[2px] relative shrink-0">
            <div className="h-[32px] relative shrink-0 w-[29px]">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 29 32">
                <g>
                  <path clipRule="evenodd" d={svgPaths.p6bc00} fill={active === 'home' ? '#FFC219' : 'black'} fillRule="evenodd" />
                </g>
              </svg>
            </div>
          </div>
          <p className={`font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12px] ${active === 'home' ? 'text-[#FFC219]' : 'text-black'}`}>Accueil</p>
        </Link>
        
        <Link to="/menu" className="content-stretch flex flex-col items-center justify-center py-[5px] relative shrink-0">
          <div className="content-stretch flex items-center px-[2px] relative shrink-0">
            <div className="h-[30px] relative shrink-0 w-[28.087px]">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28.0871 30">
                <g>
                  <path d={svgPaths.p3abf3800} fill={active === 'order' ? '#FFC219' : 'black'} />
                </g>
              </svg>
            </div>
          </div>
          <p className={`font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12px] ${active === 'order' ? 'text-[#FFC219]' : 'text-black'}`}>Commander</p>
        </Link>
        
        <Link to="/account" className="content-stretch flex flex-col items-center justify-center py-[5px] relative shrink-0">
          <div className="content-stretch flex items-center px-[2px] relative shrink-0">
            <div className="h-[31.877px] relative shrink-0 w-[30px]">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 31.8772">
                <g>
                  <path d={svgPaths.p27581070} fill={active === 'account' ? '#FFC219' : 'black'} />
                </g>
              </svg>
            </div>
          </div>
          <p className={`font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12px] ${active === 'account' ? 'text-[#FFC219]' : 'text-black'}`}>Compte</p>
        </Link>
      </div>
    </div>
  );
}
