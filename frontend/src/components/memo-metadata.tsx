import type { ComponentProps } from "react"
import { TagChip } from "@/components/tag-chip"
import { cn } from "@/lib/utils"

const dateFormatter = new Intl.DateTimeFormat(undefined, { dateStyle: "medium" })

type MemoMetadataProps = ComponentProps<"div"> & {
    createdAt: Date
    tags: string[]
}

function MemoMetadata({ createdAt, tags, className, ...props }: MemoMetadataProps) {
    const hasTags = tags.length > 0

    return (
        <div className={cn("flex flex-wrap items-center gap-2", className)} {...props}>
            <time
                dateTime={createdAt.toISOString()}
                className="font-mono text-label-md text-muted-foreground"
            >
                {dateFormatter.format(createdAt)}
            </time>

            {hasTags && (
                <ul aria-label="Tags" className="flex max-w-full flex-wrap gap-2">
                    {tags.map((tag) => (
                        <li key={tag} className="max-w-full">
                            <TagChip tag={tag} />
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

export { MemoMetadata }
