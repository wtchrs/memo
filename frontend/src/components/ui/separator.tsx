import { Separator as SeparatorPrimitive } from "@base-ui/react/separator"
import { cn } from "@/lib/utils"

function Separator({
    className,
    orientation = "horizontal",
    ...props
}: SeparatorPrimitive.Props) {
    return (
        <SeparatorPrimitive
            data-slot="separator"
            orientation={orientation}
            className={cn(
                // Borders keep the same device-pixel width at fractional display scales.
                // A 1px background box can render 1 or 2 device pixels wide.
                [
                    "shrink-0 border-border",
                    "data-horizontal:h-0 data-horizontal:self-stretch data-horizontal:border-t",
                    "data-vertical:w-0 data-vertical:self-stretch data-vertical:border-l",
                ],
                className
            )}
            {...props}
        />
    )
}

export { Separator }
