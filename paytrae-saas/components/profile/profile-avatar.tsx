import { getInitials } from "@/lib/utils/profile"

interface ProfileAvatarProps {
  src?: string
  alt: string
  displayName: string
  size?: "sm" | "md" | "lg"
  className?: string
}

const sizeClasses = {
  sm: "w-8 h-8 text-xs",
  md: "w-12 h-12 text-sm",
  lg: "w-16 h-16 text-lg",
}

export function ProfileAvatar({ src, alt, displayName, size = "md", className = "" }: ProfileAvatarProps) {
  if (src) {
    return (
      <img
        src={src || "/placeholder.svg"}
        alt={alt}
        className={`rounded-full object-cover border-2 border-cyan-500/20 ${sizeClasses[size]} ${className}`}
      />
    )
  }

  return (
    <div
      className={`rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center text-white font-semibold border-2 border-cyan-500/20 ${sizeClasses[size]} ${className}`}
    >
      {getInitials(displayName)}
    </div>
  )
}
