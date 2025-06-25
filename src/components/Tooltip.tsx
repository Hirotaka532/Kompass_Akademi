import type React from "react"
import { useState } from "react"

interface TooltipProps {
  children: React.ReactNode
  content: string
  className?: string
}

export default function Tooltip({ children, content, className = "" }: TooltipProps) {
  const [isVisible, setIsVisible] = useState(false)

  return (
    <div
      className={`tooltip-container ${className}`}
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      {children}
      {isVisible && (
        <div className="tooltip-content">
          {content}
          <div className="tooltip-arrow" />
        </div>
      )}
    </div>
  )
}