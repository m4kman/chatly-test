import type { Meta, StoryObj } from '@storybook/react';

import { CheckboxTemplate } from './checkbox-template';

const meta = {
  title: 'Components/Ui/Checkbox',
  component: CheckboxTemplate,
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
      options: ['sm', 'md', 'lg', 'xl'],
    },
  },
} satisfies Meta<typeof CheckboxTemplate>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Small: Story = {
  args: {
    size: 'sm',
    label: 'Show me upcoming events',
    hint: 'This is hint message for your toggle',
    disabled: false,
  },
};

export const Medium: Story = {
  args: {
    size: 'md',
    label: 'Show me upcoming events',
    hint: 'This is hint message for your toggle',
    disabled: false,
  },
};

export const Large: Story = {
  args: {
    size: 'lg',
    label: 'Show me upcoming events',
    hint: 'This is hint message for your toggle',
    disabled: false,
  },
};

export const ExtraLarge: Story = {
  args: {
    size: 'xl',
    label: 'Show me upcoming events',
    hint: 'This is hint message for your toggle',
    disabled: false,
  },
};
