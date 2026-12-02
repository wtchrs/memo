import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import { CheckIcon } from "lucide-react"
import { cn } from "@/lib/utils"

function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
    return (
        <CheckboxPrimitive.Root
            data-slot="checkbox"
            className={cn(
                [
                    "peer relative flex size-4 shrink-0 items-center justify-center",
                    "rounded-sm border border-checkbox-border bg-checkbox-background dark:border-[1.5px]",
                    "transition-colors",
                    // Extends the click target beyond the 16px box.
                    "after:absolute after:-inset-x-3 after:-inset-y-2",
                    "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                    "focus-visible:ring-offset-1 focus-visible:ring-offset-background",
                    "data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground",
                    "not-data-disabled:aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive",
                    "data-disabled:cursor-not-allowed data-disabled:border-disabled-fg",
                    "data-checked:data-disabled:border-transparent data-checked:data-disabled:bg-disabled-bg",
                    "data-checked:data-disabled:text-disabled-fg",
                ],
                className
            )}
            {...props}
        >
            <CheckboxPrimitive.Indicator
                data-slot="checkbox-indicator"
                className="grid place-content-center text-current transition-none [&>svg]:size-3"
            >
                <CheckIcon strokeWidth={3} />
            </CheckboxPrimitive.Indicator>
        </CheckboxPrimitive.Root>
    )
}

export { Checkbox }
