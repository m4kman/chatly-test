import type { Meta, StoryObj } from '@storybook/react';

import { RadioGroupTemplate } from './radio-group-template';

const meta = {
  title: 'Components/Ui/RadioGroup',
  component: RadioGroupTemplate,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    disabled: {
      control: 'boolean',
    },
    label: {
      control: 'text',
    },
    hint: {
      control: 'text',
    },
    size: {
      control: {
        type: 'radio',
      },
      options: ['sm', 'md'],
    },
  },
} satisfies Meta<typeof RadioGroupTemplate>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Small: Story = {
  args: {
    size: 'sm',
    label: 'Show me upcoming events',
    hint: 'This is hint for your toggle',
    disabled: false,
  },
};

export const Medium: Story = {
  args: {
    size: 'md',
    label: 'Show me upcoming events',
    hint: 'This is hint for your toggle',
    disabled: false,
  },
};
