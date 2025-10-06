import Image from "next/image"
import {IconName} from "@/types/ui"


interface IconProps {
  name: IconName;
  width?: number;
  height?: number;
  alt?: string;
  className?: string;
  priority?: boolean;
}

export default function Icon(
  {
    name,
    width = 24,
    height = 24,
    alt = "",
    className,
    priority = false,
  }: IconProps) {
  return (
    <Image
      src={`/icons/${name}.svg`}
      alt={alt}
      width={width}
      height={height}
      className={className}
      priority={priority}
    />
  );
}
