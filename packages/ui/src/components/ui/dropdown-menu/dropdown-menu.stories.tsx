import type { Meta, StoryObj } from '@storybook/react';

import { DropdownMenuTemplate } from './dropdown-template';

const meta = {
  title: 'Components/Ui/Dropdown',
  component: DropdownMenuTemplate,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    placeholder: {
      control: 'text',
    },
    triggerSizes: {
      control: {
        type: 'radio',
      },
      options: ['sm', 'md', 'lg', 'xl'],
    },
    triggerVariant: {
      control: {
        type: 'radio',
      },
      options: ['primary', 'secondary'],
    },
    contentSizes: {
      control: {
        type: 'radio',
      },
      options: ['sm', 'md', 'lg'],
    },
    itemSizes: {
      control: {
        type: 'radio',
      },
      options: ['sm', 'md', 'lg', 'xl'],
    },
    disabled: {
      control: {
        type: 'boolean',
      },
    },
  },
} satisfies Meta<typeof DropdownMenuTemplate>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    options: [
      {
        value: 'Option 1',
      },
      {
        value: 'Option 2',
      },
    ],
    placeholder: 'Select an option',
    contentSizes: 'md',
    triggerSizes: 'md',
    triggerVariant: 'primary',
    itemSizes: 'md',
    disabled: false,
  },
};
