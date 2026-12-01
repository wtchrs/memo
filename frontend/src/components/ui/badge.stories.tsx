import type { Meta, StoryObj } from "@storybook/react-vite"
import { userEvent } from "storybook/test"
import { Badge } from "./badge"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./card"

const visibleProps = ['variant', 'size', 'children'];

const meta = {
    title: 'ui/Badge',
    component: Badge,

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
        variant: 'default',
        size: 'default',
        children: 'design-system',
    },

    argTypes: {
        variant: {
            options: ['default', 'active'],
            control: 'radio',
            description: 'Use `active` for selected or filtered chips.',
            table: {
                type: { summary: "'default' | 'active'" },
                defaultValue: { summary: 'default' },
            },
        },

        size: {
            options: ['default', 'sm'],
            control: 'radio',
            description: 'Use `default` for tags and `sm` for counts.',
            table: {
                type: { summary: "'default' | 'sm'" },
                defaultValue: { summary: 'default' },
            },
        },

        children: {
            control: 'text',
        },
    },
} satisfies Meta<typeof Badge>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {};

export const Active: Story = {
    args: {
        variant: 'active',
    },
}

export const Count: Story = {
    args: {
        size: 'sm',
        children: '124',
    },
}

export const Interactive: Story = {
    render: (args) => (
        <div className="flex gap-2">
            <Badge {...args} render={<a href="#tag" />}>
                backend
            </Badge>
            <Badge {...args} variant="active" render={<button type="button" />}>
                postgres
            </Badge>
        </div>
    ),
}

export const InteractiveKeyboardFocus: Story = {
    render: Interactive.render,
    // Tab focus matches :focus-visible; programmatic focus on a link may not.
    play: async () => {
        await userEvent.tab();
    },
}

// Default chips and the dark card use the same surface color.
export const OnCard: Story = {
    parameters: {
        controls: { disable: true },
    },
    render: () => (
        <Card className="w-80 max-w-[calc(100vw-2rem)]">
            <CardHeader>
                <CardTitle>
                    <h3>Database migration guide</h3>
                </CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">
                    Back up the database before you run the migration scripts.
                </p>
            </CardContent>
            <CardFooter className="flex-wrap gap-2">
                <Badge>DevOps</Badge>
                <Badge variant="active">Postgres</Badge>
                <Badge size="sm">3</Badge>
            </CardFooter>
        </Card>
    ),
}
