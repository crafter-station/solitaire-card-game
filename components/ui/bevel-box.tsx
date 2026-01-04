import type React from "react"

interface BevelBoxProps {
  children: React.ReactNode
  className?: string
  borderWidth?: number
  borderColor?: string
  borderStyle?: "solid" | "dashed"
  shadowDepth?: number
}

export default function BevelBox({
  children,
  className = "",
  borderWidth = 4,
  borderColor = "#f4f4f4",
  borderStyle = "solid",
  shadowDepth = 4,
}: BevelBoxProps) {
  const isDashed = borderStyle === "dashed"

  return (
    <div
      className={className}
      style={{
        border: `${borderWidth}px ${borderStyle} ${borderColor}`,
        boxShadow: isDashed
          ? `inset ${shadowDepth}px ${shadowDepth}px 0 rgba(0, 0, 0, 0.2), 0 ${shadowDepth}px 0 rgba(0, 0, 0, 0.5)`
          : `inset -${shadowDepth}px -${shadowDepth}px 0 rgba(0, 0, 0, 0.5), inset ${shadowDepth}px ${shadowDepth}px 0 rgba(255, 255, 255, 0.3), 0 ${shadowDepth + 2}px 0 rgba(0, 0, 0, 0.5)`,
      }}
    >
      {children}
    </div>
  )
}
