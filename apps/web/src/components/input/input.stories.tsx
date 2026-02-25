import type { Meta, StoryObj } from '@storybook/react';
import { CircleIcon } from '@repo/icons/circle';

import { InputTemplate } from './input-template';

const meta = {
  title: 'Components/Input',
  component: InputTemplate,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    triggerSizes: {
      control: {
        type: 'radio',
      },
      options: ['sm', 'md', 'lg', 'xl'],
    },
    placeholder: {
      control: {
        type: 'text',
      },
    },
    disabled: {
      control: {
        type: 'boolean',
      },
    },
  },
} satisfies Meta<typeof InputTemplate>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithoutSlotInput: Story = {
  args: {
    placeholder: 'Without slot',
    triggerSizes: 'md',
    disabled: false,
  },
};

export const WithStartSlotInput: Story = {
  args: {
    startSlot: <CircleIcon className="size-5" />,
    placeholder: 'With start slot only',
    triggerSizes: 'md',
    disabled: false,
  },
};

export const WithEndSlotInput: Story = {
  args: {
    endSlot: <CircleIcon className="size-5" />,
    placeholder: 'With end slot only',
    triggerSizes: 'md',
    disabled: false,
  },
};

export const WithStartAndEndSlotInput: Story = {
  args: {
    startSlot: <CircleIcon className="size-5" />,
    endSlot: <CircleIcon className="size-5" />,
    placeholder: 'With start and end slot',
    triggerSizes: 'md',
    disabled: false,
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    placeholder: 'Disabled',
    triggerSizes: 'md',
  },
};
