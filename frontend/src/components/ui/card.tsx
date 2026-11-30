import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const cardVariants = cva(
    [
        "group/card flex flex-col gap-(--card-spacing) overflow-hidden py-(--card-spacing) [--card-spacing:--spacing(4)]",
        "rounded-lg border border-border bg-card text-card-foreground shadow-elev-1",
        "font-body-md text-body-md",
        "has-[>img:first-child]:pt-0 *:[img:first-child]:rounded-t-lg *:[img:last-child]:rounded-b-lg",
    ],
    {
        variants: {
            interactive: {
                // Keyboard focus inside the card shows the same treatment as pointer hover.
                // `relative` positions the link or button that composites stretch over the card.
                true: [
                    "relative transition-[border-color,box-shadow]",
                    "hover:border-primary/50 hover:shadow-elev-2",
                    "has-focus-visible:border-primary/50 has-focus-visible:shadow-elev-2",
                    "**:data-[slot=card-title]:transition-colors",
                    "hover:**:data-[slot=card-title]:text-primary",
                    "has-focus-visible:**:data-[slot=card-title]:text-primary",
                ],
                false: null,
            },
        },
        defaultVariants: {
            interactive: false,
        },
    }
)

function Card({
    className,
    interactive = false,
    ...props
}: React.ComponentProps<"div"> & VariantProps<typeof cardVariants>) {
    return (
        <div
            data-slot="card"
            className={cn(cardVariants({ interactive, className }))}
            {...props}
        />
    )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="card-header"
            className={cn(
                [
                    "group/card-header @container/card-header grid auto-rows-min items-start gap-2 rounded-t-lg px-(--card-spacing)",
                    "has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto]",
                    "[.border-b]:pb-(--card-spacing)",
                ],
                className
            )}
            {...props}
        />
    )
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="card-title"
            className={cn("font-headline-sm text-headline-sm text-card-foreground", className)}
            {...props}
        />
    )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="card-description"
            className={cn("font-body-md text-body-md text-muted-foreground", className)}
            {...props}
        />
    )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="card-action"
            className={cn(
                "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
                className
            )}
            {...props}
        />
    )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="card-content"
            className={cn("px-(--card-spacing)", className)}
            {...props}
        />
    )
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="card-footer"
            // Margins keep the divider inside the card padding, as in the memo card references.
            className={cn(
                "mx-(--card-spacing) flex items-center border-t border-border/40 pt-(--card-spacing)",
                className
            )}
            {...props}
        />
    )
}

export {
    Card,
    CardHeader,
    CardFooter,
    CardTitle,
    CardAction,
    CardDescription,
    CardContent,
}
