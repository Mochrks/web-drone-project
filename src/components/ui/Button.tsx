import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "outline" | "outline-lg" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[#52CCD3] border border-transparent text-[#070707] font-semibold rounded-[6px] hover:bg-[#3fb8bf] shadow-[0_6px_24px_-6px_rgba(82,204,211,0.55)]",
  outline:
    "bg-transparent border border-white text-white font-medium rounded-[6px] hover:bg-white/10 hover:border-[#52CCD3]",
  "outline-lg":
    "bg-transparent border border-white/80 text-white font-medium rounded-[10px] hover:bg-[#52CCD3]/15 hover:border-[#52CCD3]",
  ghost: "bg-white/5 border border-white/10 text-white font-medium rounded-[8px] hover:bg-white/15",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-[13px]",
  md: "h-11 px-6 text-[14px]",
  lg: "h-12 px-7 text-[15px] sm:text-[16px]",
};

const Button = ({
  variant = "primary",
  size,
  className = "",
  type = "button",
  children,
  ...rest
}: ButtonProps) => {
  const resolvedSize = size ?? (variant === "outline-lg" ? "lg" : "md");

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 font-poppins whitespace-nowrap transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#52CCD3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070707] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${variantClasses[variant]} ${sizeClasses[resolvedSize]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Button;
