import type { Meta, StoryObj } from "@storybook/react-vite"
import { BoldIcon, CodeIcon, ItalicIcon, ListIcon, ListOrderedIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "./button"
import { Card, CardContent, CardHeader, CardTitle } from "./card"
import { Separator } from "./separator"

const visibleProps = ['orientation'];

const meta = {
    title: 'ui/Separator',
    component: Separator,

    parameters: {
        layout: 'centered',
        controls: {
            include: visibleProps,
        },
        docs: {
            controls: {
                include: visibleProps,
            },
        },
    },

    // A separator stretches across a flex container: a column for horizontal, a row for vertical.
    render: (args) => {
        const direction = args.orientation === 'vertical' ? 'flex-row' : 'flex-col'

        return (
            <div className={cn("flex h-16 w-80 max-w-[calc(100vw-2rem)] justify-center", direction)}>
                <Separator {...args} />
            </div>
        )
    },

    args: {
        orientation: 'horizontal',
    },

    argTypes: {
        orientation: {
            control: 'inline-radio',
            options: ['horizontal', 'vertical'],
            description: 'Direction of the line. Also sets `aria-orientation`.',
            table: { defaultValue: { summary: 'horizontal' } },
        },
    },
} satisfies Meta<typeof Separator>

export default meta

type Story = StoryObj<typeof meta>

export const Horizontal: Story = {};

export const Vertical: Story = {
    args: {
        orientation: 'vertical',
    },
}

export const BetweenSections: Story = {
    parameters: {
        controls: { disable: true },
    },
    render: () => (
        <div className="flex w-64 flex-col gap-6 font-body-md text-body-md">
            <section className="flex flex-col gap-2">
                <h3 className="font-label-caps text-label-caps text-muted-foreground">Properties</h3>
                <p className="text-foreground">Created Oct 24, 2026</p>
            </section>
            <Separator />
            <section className="flex flex-col gap-2">
                <h3 className="font-label-caps text-label-caps text-muted-foreground">Document info</h3>
                <p className="text-foreground">1,240 words</p>
            </section>
        </div>
    ),
}

export const InToolbar: Story = {
    parameters: {
        controls: { disable: true },
    },
    // Not role="toolbar": that role requires arrow-key navigation, which this example does not provide.
    render: () => (
        <div
            role="group"
            aria-label="Formatting"
            className="flex h-10 items-center gap-1 rounded-lg border border-border bg-card px-2 py-1"
        >
            <Button variant="ghost" size="icon-sm" aria-label="Bold">
                <BoldIcon />
            </Button>
            <Button variant="ghost" size="icon-sm" aria-label="Italic">
                <ItalicIcon />
            </Button>
            <Separator orientation="vertical" className="mx-1 my-1.5" />
            <Button variant="ghost" size="icon-sm" aria-label="Bulleted list">
                <ListIcon />
            </Button>
            <Button variant="ghost" size="icon-sm" aria-label="Numbered list">
                <ListOrderedIcon />
            </Button>
            <Separator orientation="vertical" className="mx-1 my-1.5" />
            <Button variant="ghost" size="icon-sm" aria-label="Code">
                <CodeIcon />
            </Button>
        </div>
    ),
}

export const OnCard: Story = {
    parameters: {
        controls: { disable: true },
    },
    render: () => (
        <Card className="w-80 max-w-[calc(100vw-2rem)]">
            <CardHeader>
                <CardTitle>
                    <h3>Meeting notes: Alpha launch</h3>
                </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4 font-body-md text-body-md text-muted-foreground">
                <p>Confirm the launch date with the marketing team.</p>
                <Separator />
                <p>Review the staging deployment before Friday.</p>
            </CardContent>
        </Card>
    ),
}
