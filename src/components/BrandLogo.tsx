import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  variant?: "dark" | "light";
  className?: string;
}

export function BrandLogo({ variant = "dark", className = "" }: BrandLogoProps) {
  const textColor = variant === "dark" ? "text-white" : "text-[#101214]";
  const subColor = variant === "dark" ? "text-[#92999C]" : "text-[#4f5659]";

  return (
    <Link
      href="/"
      aria-label="Cannon Contracting — Home"
      className={`group inline-flex items-center gap-3 bg-transparent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B6CA8] ${className}`}
    >
      <div className="relative h-8 w-[46px] shrink-0 bg-transparent transition-transform duration-300 group-hover:scale-[1.03] sm:h-9 sm:w-[52px]">
        <Image
          src="/brand/cannon-mark.png"
          alt="Cannon Contracting logo"
          fill
          priority
          unoptimized
          sizes="52px"
          className="object-contain"
        />
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`font-[family-name:var(--font-manrope)] text-[14px] font-bold tracking-[0.16em] uppercase sm:text-[15px] ${textColor}`}
        >
          Cannon
        </span>
        <span
          className={`mt-1 text-[9px] font-semibold tracking-[0.26em] uppercase sm:text-[10px] ${subColor}`}
        >
          Contracting
        </span>
      </div>
    </Link>
  );
}
