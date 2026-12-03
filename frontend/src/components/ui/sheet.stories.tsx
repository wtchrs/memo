import type { Meta, StoryObj } from "@storybook/react-vite"
import { userEvent } from "storybook/test"
import { HashIcon, HomeIcon, SearchIcon } from "lucide-react"
import { Button } from "./button"
import { Input } from "./input"
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "./sheet"

const visibleProps = ['side', 'showCloseButton'];

const meta = {
    title: 'ui/Sheet',
    component: SheetContent,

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

    render: (args) => (
        <Sheet>
            <SheetTrigger render={<Button variant="outline" />}>Open sheet</SheetTrigger>
            <SheetContent {...args}>
                <SheetHeader>
                    <SheetTitle>Memo filters</SheetTitle>
                    <SheetDescription>Narrow the memo list by keyword.</SheetDescription>
                </SheetHeader>
                <div className="px-4">
                    <Input aria-label="Keyword" placeholder="Keyword" />
                </div>
                <SheetFooter>
                    <Button>Apply filters</Button>
                    <SheetClose render={<Button variant="outline" />}>Cancel</SheetClose>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    ),

    args: {
        side: 'right',
        showCloseButton: true,
    },

    argTypes: {
        side: {
            control: 'inline-radio',
            options: ['top', 'right', 'bottom', 'left'],
            description: 'Screen edge that the sheet is attached to.',
            table: { defaultValue: { summary: 'right' } },
        },
        showCloseButton: {
            control: 'boolean',
            description: 'Shows the icon button that closes the sheet in the top-right corner.',
            table: { defaultValue: { summary: 'true' } },
        },
    },
} satisfies Meta<typeof SheetContent>

export default meta

type Story = StoryObj<typeof meta>

const openSheet: Story['play'] = async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open sheet' }))
}

export const Right: Story = {
    play: openSheet,
}

export const Left: Story = {
    args: {
        side: 'left',
    },
    play: openSheet,
}

export const Top: Story = {
    args: {
        side: 'top',
    },
    play: openSheet,
}

export const Bottom: Story = {
    args: {
        side: 'bottom',
    },
    play: openSheet,
}

export const WithoutCloseButton: Story = {
    args: {
        showCloseButton: false,
    },
    play: openSheet,
}

// Opening with the keyboard moves focus into the sheet and shows the focus ring.
export const KeyboardFocus: Story = {
    play: async () => {
        await userEvent.tab()
        await userEvent.keyboard('{Enter}')
    },
}

const navigationItems = [
    { label: 'Dashboard', icon: HomeIcon },
    { label: 'Search', icon: SearchIcon },
    { label: 'Tags', icon: HashIcon },
]

export const Navigation: Story = {
    args: {
        side: 'left',
    },
    render: (args) => (
        <Sheet>
            <SheetTrigger render={<Button variant="outline" />}>Open sheet</SheetTrigger>
            <SheetContent {...args} className="data-[side=left]:w-sidebar-width">
                <SheetHeader>
                    <SheetTitle>Second Brain</SheetTitle>
                </SheetHeader>
                <nav aria-label="Main" className="px-2">
                    <ul className="flex flex-col">
                        {navigationItems.map(({ label, icon: Icon }) => (
                            <li key={label}>
                                <Button
                                    variant="ghost"
                                    className="w-full justify-start"
                                    nativeButton={false}
                                    render={<a href="#" />}
                                >
                                    <Icon />
                                    {label}
                                </Button>
                            </li>
                        ))}
                    </ul>
                </nav>
            </SheetContent>
        </Sheet>
    ),
    play: openSheet,
}
