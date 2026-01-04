import BevelBox from "./bevel-box"

interface StatBoxProps {
  label: string
  value: string | number
  variant?: "primary" | "secondary" | "accent"
}

export default function StatBox({ label, value, variant = "secondary" }: StatBoxProps) {
  const variantClasses = {
    primary: "bg-primary text-primary-foreground",
    secondary: "bg-secondary text-secondary-foreground",
    accent: "bg-accent text-accent-foreground",
  }

  return (
    <BevelBox className={`${variantClasses[variant]} p-4 min-w-[120px]`} borderWidth={4} shadowDepth={4}>
      <p className="text-pixel text-xs mb-2">{label}</p>
      <p className="text-pixel-lg font-bold">{value}</p>
    </BevelBox>
  )
}
