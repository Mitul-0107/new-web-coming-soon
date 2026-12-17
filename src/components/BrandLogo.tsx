import { ShieldCheck } from 'lucide-react';
import { useState } from 'react';

export function BrandLogo() {
  const [imageMissing, setImageMissing] = useState(false);

  return (
    <div className="animate-fade-up mb-8 sm:mb-10">
      <div className="animate-float-slow">
        <div className="logo-ring relative w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-3xl flex items-center justify-center p-3 backdrop-blur-xl">
          {!imageMissing ? (
            <img
              src="/assets/aistudio/logo1_81bc246c.PNG"
              alt="Exploit Eductor Logo"
              referrerPolicy="no-referrer"
              draggable={false}
              onError={() => setImageMissing(true)}
              className="w-full h-full object-contain rounded-2xl select-none"
            />
          ) : (
            <div className="w-full h-full rounded-2xl border border-dashed border-cyan-400/35 bg-[#020611]/75 flex flex-col items-center justify-center px-2 text-center">
              <ShieldCheck
                className="w-8 h-8 text-cyan-400/85 mb-1.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span className="font-mono text-[10px] leading-tight text-cyan-200/85 tracking-wide">
                Exploit Eductor
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
