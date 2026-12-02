import type { Meta, StoryObj } from "@storybook/react-vite"
import { fn, userEvent } from "storybook/test"
import { Card, CardContent, CardHeader, CardTitle } from "./card"
import { Checkbox } from "./checkbox"

const visibleProps = ['defaultChecked', 'disabled', 'aria-invalid', 'aria-label'];

const meta = {
    title: 'ui/Checkbox',
    component: Checkbox,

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

    // Remount when Controls change the initial state of this uncontrolled checkbox.
    render: (args) => <Checkbox {...args} key={String(args.defaultChecked)} />,

    args: {
        defaultChecked: false,
        disabled: false,
        'aria-invalid': false,
        'aria-label': 'Deploy staging environment',
        onCheckedChange: fn(),
    },

    argTypes: {
        defaultChecked: {
            control: 'boolean',
            description: 'Initial state of the uncontrolled checkbox.',
            table: { defaultValue: { summary: 'false' } },
        },
        disabled: {
            control: 'boolean',
            description: 'Prevents toggling and removes the checkbox from keyboard navigation.',
            table: { defaultValue: { summary: 'false' } },
        },
        'aria-invalid': {
            control: 'boolean',
            description: 'Marks an error without running validation. Disabled styles take precedence.',
        },
        'aria-label': {
            control: 'text',
            description: 'Accessible name for examples without a visible label.',
        },
    },
} satisfies Meta<typeof Checkbox>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {};

export const Checked: Story = {
    args: {
        defaultChecked: true,
    },
}

export const Disabled: Story = {
    args: {
        disabled: true,
    },
}

export const DisabledChecked: Story = {
    args: {
        defaultChecked: true,
        disabled: true,
    },
}

export const Invalid: Story = {
    args: {
        'aria-invalid': true,
    },
}

// The error border replaces the checked border because invalid styles have no other error cue.
export const InvalidChecked: Story = {
    args: {
        defaultChecked: true,
        'aria-invalid': true,
    },
}

export const KeyboardFocus: Story = {
    play: async () => {
        await userEvent.tab();
    },
}

export const InvalidKeyboardFocus: Story = {
    args: Invalid.args,
    play: KeyboardFocus.play,
}

export const WithLabel: Story = {
    parameters: {
        controls: { exclude: ['aria-label'] },
    },
    render: (args) => (
        <label className="flex items-center gap-2 font-body-md text-body-md text-foreground">
            <Checkbox {...args} aria-label={undefined} key={String(args.defaultChecked)} />
            Deploy staging environment
        </label>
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
            <CardContent>
                <ul className="flex flex-col gap-2 font-body-md text-body-md text-muted-foreground">
                    <li>
                        <label className="flex items-center gap-2">
                            <Checkbox />
                            <span className="peer-data-checked:text-outline peer-data-checked:line-through dark:peer-data-checked:text-muted-foreground/85">
                                Finalize marketing copy
                            </span>
                        </label>
                    </li>
                    <li>
                        <label className="flex items-center gap-2">
                            <Checkbox defaultChecked />
                            <span className="peer-data-checked:text-outline peer-data-checked:line-through dark:peer-data-checked:text-muted-foreground/85">
                                Deploy staging environment
                            </span>
                        </label>
                    </li>
                </ul>
            </CardContent>
        </Card>
    ),
}
