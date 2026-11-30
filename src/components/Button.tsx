import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ReactNode } from "react";

type ButtonVariant = "primary" | "outline-light" | "outline-dark" | "ghost";

interface ActionLinkProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  showArrow?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[#1B6CA8] text-white hover:bg-[#2480C4] border border-[#1B6CA8] hover:border-[#2480C4]",
  "outline-light":
    "bg-transparent text-white border border-white/25 hover:border-white hover:bg-white/5",
  "outline-dark":
    "bg-transparent text-[#101214] border border-[#101214]/25 hover:border-[#101214] hover:bg-[#101214]/5",
  ghost:
    "bg-transparent text-white hover:text-[#1B6CA8] px-0 border-transparent",
};

export function ActionLink({
  href,
  children,
  variant = "primary",
  className = "",
  showArrow = true,
}: ActionLinkProps) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-medium tracking-wide transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B6CA8] ${variantClasses[variant]} ${className}`}
    >
      <span>{children}</span>
      {showArrow && (
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </Link>
  );
}
