import { useEffect, useState } from 'react';
import svgPaths from "../../imports/svg-g7gkkgj854";
import imgText1 from "figma:asset/5e547f54fadc03b9fd29c1364208636108e77c0c.png";
import imgFrame4 from "figma:asset/1f1eab12ff7f533d9a196357f1d20e357f425b17.png";

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

export default function LoadingScreen({ onLoadingComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Simulate loading progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          // Wait a bit before fading out
          setTimeout(() => {
            setIsVisible(false);
            setTimeout(() => {
              onLoadingComplete();
            }, 500); // Wait for fade out animation
          }, 300);
          return 100;
        }
        // Random increment for more natural feel
        return Math.min(prev + Math.random() * 15 + 5, 100);
      });
    }, 200);

    return () => clearInterval(interval);
  }, [onLoadingComplete]);

  if (!isVisible) {
    return null;
  }

  return (
    <div 
      className={`fixed inset-0 z-[9999] bg-white flex flex-col items-center justify-center transition-opacity duration-500 ${
        progress >= 100 ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="content-stretch flex flex-col gap-[50px] items-center justify-center relative w-full max-w-[390px] px-[20px]">
        {/* Logo */}
        <div className="relative w-full max-w-[284px] animate-in fade-in zoom-in duration-700">
          <img 
            alt="Click & Galette" 
            className="w-full h-auto drop-shadow-2xl" 
            src={imgText1} 
          />
        </div>

        {/* Animated galette image */}
        <div className="relative w-[300px] h-[300px] animate-in fade-in zoom-in duration-700 delay-300">
          <img 
            alt="Galette" 
            className="w-full h-full object-cover animate-pulse-slow" 
            src={imgFrame4} 
          />
          {/* Rotating effect */}
          <div 
            className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#FFC219]/20 to-transparent animate-spin-slow"
            style={{ animationDuration: '3s' }}
          />
        </div>

        {/* Progress section */}
        <div className="content-stretch flex flex-col font-['Luckiest_Guy:Regular',sans-serif] gap-[20px] items-center justify-center leading-[normal] not-italic text-center whitespace-pre-wrap animate-in fade-in slide-in-from-bottom duration-700 delay-500">
          <p className="text-[20px] text-black tracking-[1px]">
            Chargement en cours...
          </p>
          <p className="text-[#ffc219] text-[40px] tracking-[2px] font-bold animate-pulse">
            {Math.round(progress)}%
          </p>
          
          {/* Progress bar */}
          <div className="w-[200px] h-[8px] bg-[#E5E5E5] rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-[#FFC219] to-[#FFD145] rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Arrow indicator */}
        <div className="animate-bounce">
          <svg 
            className="w-[19px] h-[38px]" 
            fill="none" 
            preserveAspectRatio="none" 
            viewBox="0 0 19 38"
          >
            <path 
              clipRule="evenodd" 
              d={svgPaths.p3b99600} 
              fill="#FFC219" 
              fillRule="evenodd" 
            />
          </svg>
        </div>
      </div>

      {/* Bottom indicator */}
      <div className="absolute bottom-[30px]">
        <div className="bg-black h-[5px] rounded-[100px] w-[134px]" />
      </div>
    </div>
  );
}
