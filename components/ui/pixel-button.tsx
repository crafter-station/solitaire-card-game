import type React from "react"

interface PixelButtonProps {
  children: React.ReactNode
  onClick?: () => void
  disabled?: boolean
  type?: "button" | "submit" | "reset"
  className?: string
  variant?: "primary" | "secondary" | "accent"
  size?: "sm" | "md" | "lg"
  withGlow?: boolean
}

export default function PixelButton({
  children,
  onClick,
  disabled = false,
  type = "button",
  className = "",
  variant = "accent",
  size = "md",
  withGlow = false,
}: PixelButtonProps) {
  const variantClasses = {
    primary: "bg-primary text-foreground hover:bg-secondary",
    secondary: "bg-secondary text-secondary-foreground hover:bg-primary",
    accent: "bg-accent text-accent-foreground hover:bg-primary hover:text-primary-foreground",
  }

  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-10 py-5 text-xl",
  }

  const glowStyle = withGlow && !disabled ? "0 0 40px rgba(255, 0, 110, 0.6)" : ""

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${variantClasses[variant]} ${sizeClasses[size]} font-pixel disabled:opacity-50 disabled:cursor-not-allowed transition-all relative overflow-hidden group ${className}`}
      style={{
        border: "6px solid #f4f4f4",
        boxShadow: disabled
          ? "inset -6px -6px 0 rgba(0, 0, 0, 0.5), inset 6px 6px 0 rgba(255, 255, 255, 0.2), 0 6px 0 rgba(0, 0, 0, 0.5)"
          : `inset -6px -6px 0 rgba(0, 0, 0, 0.5), inset 6px 6px 0 rgba(255, 255, 255, 0.3), 0 10px 0 rgba(0, 0, 0, 0.5)${glowStyle ? `, ${glowStyle}` : ""}`,
      }}
    >
      <span className="relative z-10 drop-shadow-lg">{children}</span>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-30 transform -skew-x-12 group-hover:translate-x-full transition-all duration-1000"></div>
    </button>
  )
}
