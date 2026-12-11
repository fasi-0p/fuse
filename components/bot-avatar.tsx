import { Avatar as DiceBearAvatar, Style } from "@dicebear/core"
import thumbs from "@dicebear/styles/thumbs.json"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const botStyle = new Style(thumbs)

type BotAvatarProps = {
  seed: string
  name?: string
  size?: "default" | "sm" | "lg"
  className?: string
}

export function BotAvatar({
  seed,
  name,
  size = "default",
  className,
}: BotAvatarProps) {
  const src = new DiceBearAvatar(botStyle, { seed }).toDataUri()
  const fallback = name?.trim().charAt(0).toUpperCase() || "B"

  return (
    <Avatar size={size} className={className}>
      <AvatarImage src={src} alt={name ? `${name} avatar` : "Bot avatar"} />
      <AvatarFallback>{fallback}</AvatarFallback>
    </Avatar>
  )
}
