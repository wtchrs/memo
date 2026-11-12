import type { Meta, StoryObj } from "@storybook/react-vite"
import { createElement } from "react"
import { fn, within } from "storybook/test"
import { Input } from "./input"

const visibleProps = ['placeholder', 'defaultValue', 'disabled', 'aria-invalid', 'readOnly', 'type', 'aria-label'];

const meta = {
    title: 'ui/Input',
    component: Input,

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
        (Story) => createElement('div', { className: 'w-80 max-w-[calc(100vw-2rem)]' }, createElement(Story)),
    ],

    // Remount when Controls change the initial value of this uncontrolled input.
    render: (args) => {
        const defaultValue = args.type === 'file' ? undefined : args.defaultValue;
        return createElement(Input, { ...args, defaultValue, key: `${args.type}-${defaultValue}` });
    },

    args: {
        placeholder: 'Enter a memo title...',
        defaultValue: '',
        disabled: false,
        'aria-invalid': 'false',
        readOnly: false,
        type: 'text',
        'aria-label': 'Memo title',
        onChange: fn(),
    },

    argTypes: {
        placeholder: {
            control: 'text',
            description: 'Hint shown when the input is empty. Provide a separate accessible name.',
        },
        defaultValue: {
            control: 'text',
            description: 'Initial value of the uncontrolled input.',
        },
        disabled: {
            control: 'boolean',
            description: 'Prevents editing and removes the input from keyboard navigation.',
            table: { defaultValue: { summary: 'false' } },
        },
        'aria-invalid': {
            // String values preserve grammar and spelling when Storybook restores URL args.
            options: ['false', 'true', 'grammar', 'spelling'],
            control: 'radio',
            description: 'Marks an error without running validation. Disabled styles take precedence.',
            table: {
                type: { summary: "boolean | 'true' | 'false' | 'grammar' | 'spelling'" },
            },
        },
        readOnly: {
            control: 'boolean',
            description: 'Prevents editing while keeping the input focusable and its text selectable.',
            table: { defaultValue: { summary: 'false' } },
        },
        type: {
            options: ['text', 'password', 'email', 'search', 'tel', 'url', 'number', 'file'],
            control: 'select',
            description: 'Native input type. File inputs do not accept an initial value.',
        },
        'aria-label': {
            control: 'text',
            description: 'Accessible name for examples without a visible label.',
        },
    },
} satisfies Meta<typeof Input>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {};

export const WithValue: Story = {
    args: {
        defaultValue: 'Project architecture',
    },
}

export const LongValue: Story = {
    args: {
        defaultValue: 'Research notes on organizing a growing collection of interconnected project ideas',
    },
}

export const Disabled: Story = {
    args: {
        disabled: true,
    },
}

export const DisabledWithValue: Story = {
    args: {
        ...WithValue.args,
        disabled: true,
    },
}

export const Invalid: Story = {
    args: {
        defaultValue: 'Untitled',
        'aria-invalid': 'true',
    },
}

export const DisabledWithInvalid: Story = {
    args: {
        ...Invalid.args,
        disabled: true,
    },
}

export const ReadOnly: Story = {
    args: {
        ...WithValue.args,
        readOnly: true,
    },
}

export const Password: Story = {
    args: {
        type: 'password',
        defaultValue: 'example-password',
        placeholder: 'Enter a password...',
        'aria-label': 'Password',
    },
}

export const Search: Story = {
    args: {
        type: 'search',
        placeholder: 'Search memos...',
        'aria-label': 'Search memos',
    },
}

export const File: Story = {
    args: {
        type: 'file',
        defaultValue: undefined,
        placeholder: undefined,
        'aria-label': 'Attachment',
    },
    argTypes: {
        defaultValue: { control: false },
    },
}

export const Focused: Story = {
    play: ({ canvasElement }) => {
        const input = within(canvasElement).getByRole('textbox');
        input.focus();
    },
}

export const InvalidFocused: Story = {
    args: Invalid.args,
    play: Focused.play,
}
