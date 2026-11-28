import Image from "next/image";

/**
 * Fertility hero visual: the rose-gold mother-and-child illustration as a clean
 * transparent cut-out, floating directly on the hero background (no card, border
 * or shadow), brought to life with coded overlays — a glow pulse that travels
 * along the heartbeat line, a heart illumination synced to it, a soft rose-gold
 * ambient glow, and a gentle float/breath. Pure next/image + CSS. All motion is
 * disabled under prefers-reduced-motion.
 */
export function HeartbeatArt() {
  return (
    <div className="relative mx-auto w-full max-w-[600px]">
      <style>{`
        .hbx{animation:hbx-float 7s ease-in-out infinite}
        .hbx-img{animation:hbx-breath 6s ease-in-out infinite;transform-origin:50% 55%}
        .hbx-glow{animation:hbx-glow 3.2s ease-in-out infinite}
        .hbx-pulse{animation:hbx-travel 3.2s linear infinite}
        @keyframes hbx-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        @keyframes hbx-breath{0%,100%{transform:scale(1)}50%{transform:scale(1.012)}}
        @keyframes hbx-glow{0%,38%,100%{opacity:0;transform:translate(-50%,-50%) scale(.82)}50%{opacity:.8;transform:translate(-50%,-50%) scale(1.08)}62%{opacity:.2;transform:translate(-50%,-50%) scale(1)}}
        @keyframes hbx-travel{0%{left:4%;opacity:0}10%{opacity:1}90%{opacity:1}100%{left:96%;opacity:0}}
        @media (prefers-reduced-motion: reduce){
          .hbx,.hbx-img,.hbx-glow,.hbx-pulse{animation:none}
          .hbx-glow,.hbx-pulse{display:none}
        }
      `}</style>

      {/* Soft rose-gold ambient glow behind the illustration */}
      <span
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[108%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#FCEAF1_0%,#F7D9E4_42%,transparent_70%)]"
      />

      <div className="hbx relative">
        <Image
          src="/fertility/birth-roots-mother-child-hero-transparent.png"
          alt="A mother lovingly embracing her sleeping newborn, held within a rose-gold heart and heartbeat line"
          width={1536}
          height={1024}
          priority
          sizes="(max-width: 768px) 92vw, 600px"
          className="hbx-img h-auto w-full object-contain"
        />

        {/* Heart illumination — pulses as the travelling glow reaches the centre */}
        <span
          aria-hidden
          className="hbx-glow pointer-events-none absolute left-1/2 top-[48%] size-[38%] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.85)_0%,rgba(248,201,221,0.5)_45%,transparent_72%)] mix-blend-screen"
        />

        {/* Glow pulse travelling along the heartbeat line (~54% height) */}
        <span
          aria-hidden
          className="hbx-pulse pointer-events-none absolute top-[54%] size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white blur-[3px] shadow-[0_0_14px_6px_rgba(255,253,254,0.85)]"
        />
      </div>
    </div>
  );
}
