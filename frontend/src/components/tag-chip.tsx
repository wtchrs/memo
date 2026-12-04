import type { ComponentProps } from "react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

type TagChipProps = Omit<ComponentProps<typeof Badge>, "children" | "size"> & {
    tag: string
}

function TagChip({ tag, className, ...props }: TagChipProps) {
    return (
        // The width limit and truncation keep long tag names inside narrow containers.
        <Badge className={cn("max-w-full", className)} {...props}>
            <span className="truncate">#{tag}</span>
        </Badge>
    )
}

export { TagChip }
