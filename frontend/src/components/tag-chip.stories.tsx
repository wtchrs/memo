import type { Meta, StoryObj } from "@storybook/react-vite"
import { userEvent } from "storybook/test"
import { TagChip } from "./tag-chip"

const visibleProps = ['tag', 'variant'];

const meta = {
    title: 'composite/TagChip',
    component: TagChip,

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
        tag: 'backend',
        variant: 'default',
    },

    argTypes: {
        tag: {
            control: 'text',
            description: 'Tag name without the `#` prefix, in its stored letter case.',
        },

        variant: {
            options: ['default', 'active'],
            control: 'radio',
            description: 'Use `active` for selected or filtered tags.',
            table: {
                type: { summary: "'default' | 'active'" },
                defaultValue: { summary: 'default' },
            },
        },
    },
} satisfies Meta<typeof TagChip>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {};

export const Active: Story = {
    args: {
        variant: 'active',
    },
}

export const StoredLetterCase: Story = {
    parameters: {
        controls: { disable: true },
    },
    render: () => (
        <div className="flex gap-2">
            <TagChip tag="DevOps" />
            <TagChip tag="postgres" />
            <TagChip tag="WORK" />
        </div>
    ),
}

export const Interactive: Story = {
    render: (args) => (
        <div className="flex gap-2">
            <TagChip {...args} render={<a href="#tag" />} />
            <TagChip
                {...args}
                tag="postgres"
                variant="active"
                render={<button type="button" aria-pressed="true" />}
            />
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

export const LongTagName: Story = {
    args: {
        tag: 'architecture-decision-records-for-the-sync-engine',
    },
    decorators: [
        (Story) => (
            <div className="w-48 border border-dashed border-border p-2">
                <Story />
            </div>
        ),
    ],
}
