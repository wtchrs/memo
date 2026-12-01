import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
    [
        "group/badge inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden",
        // A transparent border keeps the chip size equal in themes that add a stroke.
        "rounded border border-transparent",
        "font-label-md text-label-md whitespace-nowrap transition-colors",
        "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
        "focus-visible:ring-offset-1 focus-visible:ring-offset-background",
        "[&>svg]:pointer-events-none [&>svg]:size-3!",
    ],
    {
        variants: {
            variant: {
                default: [
                    "bg-surface-container text-chip-foreground dark:border-border",
                    "[a]:hover:bg-surface-container-high [button]:hover:bg-surface-container-high",
                ],
                active: [
                    "bg-primary/10 text-primary",
                    "dark:border-primary/50 dark:bg-primary/15 dark:text-primary-fixed-dim",
                ],
            },
            size: {
                default: "px-2 py-1 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5",
                sm: "px-2 py-0.5 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
)

function Badge({
    className,
    variant = "default",
    size = "default",
    render,
    ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
    return useRender({
        defaultTagName: "span",
        props: mergeProps<"span">(
            {
                className: cn(badgeVariants({ variant, size }), className),
            },
            props
        ),
        render,
        state: {
            slot: "badge",
            variant,
        },
    })
}

export { Badge }
