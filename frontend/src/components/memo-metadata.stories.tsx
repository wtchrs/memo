import type { Meta, StoryObj } from "@storybook/react-vite"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card"
import { MemoMetadata } from "./memo-metadata"

const visibleProps = ['tags'];

const meta = {
    title: 'composite/MemoMetadata',
    component: MemoMetadata,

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

    args: {
        createdAt: new Date('2026-10-24T09:41:00'),
        tags: ['backend', 'Bun'],
    },

    argTypes: {
        createdAt: {
            control: false,
            description: 'Memo creation time. The date uses the reader\'s locale.',
        },

        tags: {
            control: 'object',
            description: 'Tag names without the `#` prefix, in their stored letter case.',
        },
    },
} satisfies Meta<typeof MemoMetadata>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {};

export const WithoutTags: Story = {
    args: {
        tags: [],
    },
}

export const LongTagNames: Story = {
    args: {
        tags: ['architecture-decision-records-for-the-sync-engine', 'Postgres', 'performance'],
    },
    decorators: [
        (Story) => (
            <div className="w-64 border border-dashed border-border p-2">
                <Story />
            </div>
        ),
    ],
}

export const InCardFooter: Story = {
    render: (args) => (
        <Card className="w-80 max-w-[calc(100vw-2rem)]">
            <CardHeader>
                <CardTitle>
                    <h3>Backend API integration</h3>
                </CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">
                    Evaluate Bun as a replacement for the Node.js backend to reduce cold start times.
                </p>
            </CardContent>
            <CardFooter>
                <MemoMetadata {...args} className="w-full justify-between" />
            </CardFooter>
        </Card>
    ),
}

export const BelowEditorTitle: Story = {
    parameters: {
        layout: 'padded',
    },
    render: (args) => (
        <div className="max-w-2xl">
            <h1 className="mb-8 font-display-lg text-display-lg text-foreground">
                Backend API integration with Bun and Postgres
            </h1>
            <MemoMetadata {...args} className="border-b border-border pb-6" />
        </div>
    ),
}
