import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "@/lib/utils"

// TODO: remove former input component and its story file

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
    return (
        <InputPrimitive
            type={type}
            data-slot="input"
            className={cn(
                [
                    "block h-10 w-full min-w-0 rounded border border-input",
                    "bg-input-background px-3 py-2 text-foreground font-body-md text-body-md transition-colors",
                    "placeholder:text-muted-foreground",
                    "focus:border-ring focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                    "focus-visible:ring-offset-1 focus-visible:ring-offset-background",
                    "dark:focus:shadow-[0_0_0_1px] dark:focus:shadow-ring/25",
                    "enabled:aria-invalid:border-destructive enabled:aria-invalid:focus-visible:ring-destructive",
                    "dark:enabled:aria-invalid:focus:shadow-destructive/25",
                    "enabled:aria-[invalid=grammar]:border-destructive enabled:aria-[invalid=grammar]:focus-visible:ring-destructive",
                    "dark:enabled:aria-[invalid=grammar]:focus:shadow-destructive/25",
                    "enabled:aria-[invalid=spelling]:border-destructive enabled:aria-[invalid=spelling]:focus-visible:ring-destructive",
                    "dark:enabled:aria-[invalid=spelling]:focus:shadow-destructive/25",
                    "disabled:cursor-not-allowed disabled:bg-surface-container-low",
                    "disabled:border-disabled-border disabled:text-disabled-fg disabled:placeholder:text-disabled-fg",
                    "file:mr-3 file:inline-flex file:h-6 file:border-0 file:bg-transparent",
                    "file:font-body-md file:text-body-md file:font-medium file:text-foreground disabled:file:text-disabled-fg",
                ],
                className
            )}
            {...props}
        />
    )
}

export { Input }
