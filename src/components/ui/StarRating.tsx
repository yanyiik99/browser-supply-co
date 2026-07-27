import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

const sizeMap = {
  sm: "size-3",
  md: "size-3.5",
  lg: "size-5",
} as const;

export interface StarRatingProps {
  count?: number;
  size?: keyof typeof sizeMap;
  className?: string;
}

/** Pure presentational star rating. */
export default function StarRating({ count = 5, size = "md", className }: StarRatingProps) {
  return (
    <div className={cn("flex gap-0.5", className)}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className={cn(sizeMap[size], "fill-white text-white")} />
      ))}
    </div>
  );
}
