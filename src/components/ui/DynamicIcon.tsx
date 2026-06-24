import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";

export function DynamicIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const iconMap = Icons as unknown as Record<string, LucideIcon>;
  const Icon = iconMap[name] || Icons.Star;
  return <Icon className={className} />;
}
