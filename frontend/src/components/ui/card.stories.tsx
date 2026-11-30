import type { Meta, StoryObj } from "@storybook/react-vite"
import { EllipsisIcon } from "lucide-react"
import { userEvent } from "storybook/test"
import { Button } from "./button"
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "./card"

const visibleProps = ['interactive'];

const meta = {
    title: 'ui/Card',
    component: Card,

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

    decorators: [
        (Story) => (
            <div className="w-80 max-w-[calc(100vw-2rem)]">
                <Story />
            </div>
        ),
    ],

    render: (args) => (
        <Card {...args}>
            <CardHeader>
                <CardTitle>
                    <h3>Project architecture</h3>
                </CardTitle>
                <CardDescription>Auth module migration</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">
                    Move the auth module to a separate service. Review the API gateway
                    configuration before the next planning meeting.
                </p>
            </CardContent>
            <CardFooter>
                <time dateTime="2026-10-24" className="font-label-md text-label-md text-muted-foreground">
                    Oct 24, 2026
                </time>
            </CardFooter>
        </Card>
    ),

    args: {
        interactive: false,
    },

    argTypes: {
        interactive: {
            control: 'boolean',
            description: 'Styles the card as one click target on hover and while an element inside it has keyboard focus. Stretch a link or button in the card to make it clickable.',
            table: { defaultValue: { summary: 'false' } },
        },
    },
} satisfies Meta<typeof Card>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {};

export const WithAction: Story = {
    render: (args) => (
        <Card {...args}>
            <CardHeader>
                <CardTitle>
                    <h3>Meeting notes: alpha launch</h3>
                </CardTitle>
                <CardDescription>Release planning</CardDescription>
                <CardAction>
                    <Button variant="ghost" size="icon-sm" aria-label="Memo options">
                        <EllipsisIcon />
                    </Button>
                </CardAction>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">
                    Finalize the marketing copy and deploy the staging environment.
                </p>
            </CardContent>
        </Card>
    ),
}

export const LongTitleWithAction: Story = {
    render: (args) => (
        <Card {...args}>
            <CardHeader>
                <CardTitle>
                    <h3>Research notes on organizing a growing collection of interconnected project ideas</h3>
                </CardTitle>
                <CardAction>
                    <Button variant="ghost" size="icon-sm" aria-label="Memo options">
                        <EllipsisIcon />
                    </Button>
                </CardAction>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">
                    Group related ideas by project before linking them across areas.
                </p>
            </CardContent>
        </Card>
    ),
}

export const ContentOnly: Story = {
    render: (args) => (
        <Card {...args}>
            <CardContent>
                <p>
                    If we combine profile setup with the first preference selection,
                    users complete onboarding in fewer steps.
                </p>
            </CardContent>
        </Card>
    ),
}

export const Interactive: Story = {
    args: {
        interactive: true,
    },
    render: (args) => (
        <Card {...args}>
            <CardHeader>
                <CardTitle>
                    <h3>
                        <a href="#memo" className="after:absolute after:inset-0">
                            Books to read
                        </a>
                    </h3>
                </CardTitle>
                <CardAction className="relative z-10">
                    <Button variant="ghost" size="icon-sm" aria-label="Memo options">
                        <EllipsisIcon />
                    </Button>
                </CardAction>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">
                    Thinking, Fast and Slow; Deep Work; The Design of Everyday Things.
                </p>
            </CardContent>
            <CardFooter>
                <time dateTime="2026-10-20" className="font-label-md text-label-md text-muted-foreground">
                    Oct 20, 2026
                </time>
            </CardFooter>
        </Card>
    ),
}

export const InteractiveKeyboardFocus: Story = {
    args: Interactive.args,
    render: Interactive.render,
    // Tab focus matches :focus-visible; programmatic focus on a link may not.
    play: async () => {
        await userEvent.tab();
    },
}
