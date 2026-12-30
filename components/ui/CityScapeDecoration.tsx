import { cn } from "@/lib/utils";

interface CityScapeDecorationProps {
  className?: string;
}

export default function CityScapeDecoration({ className }: CityScapeDecorationProps) {
  return (
    <div className={cn("relative w-full overflow-hidden", className)} aria-hidden>
      {/* Decorative dot */}
      <div className="absolute top-8 left-1/2 -translate-x-16 w-8 h-8 rounded-full bg-gold opacity-80" />
      {/* SVG cityscape illustration */}
      <svg
        viewBox="0 0 1200 220"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto text-ink opacity-20"
        aria-hidden
      >
        {/* Ground */}
        <line x1="0" y1="200" x2="1200" y2="200" stroke="currentColor" strokeWidth="1.5" />
        {/* Buildings — left cluster */}
        <rect x="40" y="120" width="40" height="80" fill="none" stroke="currentColor" strokeWidth="1" />
        <rect x="90" y="80" width="60" height="120" fill="none" stroke="currentColor" strokeWidth="1" />
        <rect x="160" y="100" width="35" height="100" fill="none" stroke="currentColor" strokeWidth="1" />
        <rect x="200" y="60" width="70" height="140" fill="none" stroke="currentColor" strokeWidth="1" />
        <rect x="280" y="90" width="45" height="110" fill="none" stroke="currentColor" strokeWidth="1" />
        {/* Antenna */}
        <line x1="225" y1="60" x2="225" y2="30" stroke="currentColor" strokeWidth="1" />
        {/* Mid cluster */}
        <rect x="350" y="50" width="80" height="150" fill="none" stroke="currentColor" strokeWidth="1" />
        <rect x="440" y="100" width="50" height="100" fill="none" stroke="currentColor" strokeWidth="1" />
        <rect x="500" y="70" width="60" height="130" fill="none" stroke="currentColor" strokeWidth="1" />
        <rect x="570" y="110" width="40" height="90" fill="none" stroke="currentColor" strokeWidth="1" />
        <line x1="380" y1="50" x2="380" y2="10" stroke="currentColor" strokeWidth="1" />
        {/* Right cluster */}
        <rect x="640" y="90" width="55" height="110" fill="none" stroke="currentColor" strokeWidth="1" />
        <rect x="705" y="60" width="75" height="140" fill="none" stroke="currentColor" strokeWidth="1" />
        <rect x="790" y="100" width="40" height="100" fill="none" stroke="currentColor" strokeWidth="1" />
        <rect x="840" y="80" width="55" height="120" fill="none" stroke="currentColor" strokeWidth="1" />
        <rect x="905" y="110" width="35" height="90" fill="none" stroke="currentColor" strokeWidth="1" />
        <line x1="740" y1="60" x2="740" y2="20" stroke="currentColor" strokeWidth="1" />
        {/* Far right */}
        <rect x="960" y="70" width="65" height="130" fill="none" stroke="currentColor" strokeWidth="1" />
        <rect x="1035" y="100" width="45" height="100" fill="none" stroke="currentColor" strokeWidth="1" />
        <rect x="1090" y="120" width="70" height="80" fill="none" stroke="currentColor" strokeWidth="1" />
        {/* Airplane */}
        <g transform="translate(130,155) rotate(-5)">
          <line x1="0" y1="0" x2="40" y2="0" stroke="currentColor" strokeWidth="1" />
          <line x1="10" y1="0" x2="20" y2="-10" stroke="currentColor" strokeWidth="0.8" />
          <line x1="10" y1="0" x2="20" y2="10" stroke="currentColor" strokeWidth="0.8" />
          <line x1="35" y1="0" x2="40" y2="-4" stroke="currentColor" strokeWidth="0.8" />
        </g>
        {/* Birds */}
        <g stroke="currentColor" strokeWidth="0.8" fill="none">
          <path d="M 900 40 q 5-5 10 0" /><path d="M 915 35 q 5-5 10 0" />
          <path d="M 930 42 q 5-5 10 0" /><path d="M 950 30 q 5-5 10 0" />
        </g>
        {/* Windows */}
        {[100,115,130,100,115,130].map((y, i) => (
          <rect key={i} x={95 + (i % 3) * 14} y={y} width="8" height="6" fill="none" stroke="currentColor" strokeWidth="0.5" />
        ))}
        {[70,85,100,115,70,85,100,115].map((y, i) => (
          <rect key={`b2-${i}`} x={210 + (i % 4 < 2 ? 0 : 20)} y={y} width="10" height="7" fill="none" stroke="currentColor" strokeWidth="0.5" />
        ))}
      </svg>
    </div>
  );
}
