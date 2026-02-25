import type { Meta, StoryObj } from '@storybook/react';

import { ChipTemplate } from './chip-template';

const meta = {
  title: 'Components/Chip',
  component: ChipTemplate,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
    },
    size: {
      control: {
        type: 'radio',
      },
      options: ['sm', 'md', 'lg', 'xl'],
    },
    disabled: {
      control: 'boolean',
    },
    error: {
      control: 'boolean',
    },
    crossable: {
      control: 'boolean',
    },
    startIcon: {
      control: 'boolean',
      defaultValue: false,
    },
    endIcon: {
      control: 'boolean',
      defaultValue: false,
    },
  },
} satisfies Meta<typeof ChipTemplate>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Small: Story = {
  args: {
    size: 'sm',
    label: 'Chip',
    startIcon: true,
    endIcon: false,
    disabled: false,
    error: false,
    crossable: true,
  },
};

export const Medium: Story = {
  args: {
    size: 'md',
    label: 'Chip',
    startIcon: true,
    endIcon: false,
    disabled: false,
    error: false,
    crossable: true,
  },
};

export const Large: Story = {
  args: {
    size: 'lg',
    label: 'Chip',
    startIcon: true,
    endIcon: false,
    disabled: false,
    error: false,
    crossable: true,
  },
};

export const ExtraLarge: Story = {
  args: {
    size: 'xl',
    label: 'Chip',
    startIcon: true,
    endIcon: false,
    disabled: false,
    error: false,
    crossable: true,
  },
};

export const Error: Story = {
  args: {
    size: 'md',
    label: 'Chip',
    startIcon: true,
    endIcon: false,
    disabled: false,
    error: true,
    crossable: true,
  },
};

export const Disabled: Story = {
  args: {
    size: 'md',
    label: 'Chip',
    startIcon: true,
    endIcon: false,
    disabled: true,
    error: false,
    crossable: true,
  },
};

export const WithoutCross: Story = {
  args: {
    size: 'md',
    label: 'Chip',
    startIcon: true,
    endIcon: false,
    disabled: false,
    error: false,
    crossable: false,
  },
};

export const WithEndIcon: Story = {
  args: {
    size: 'md',
    label: 'Chip',
    startIcon: true,
    endIcon: true,
    disabled: false,
    error: false,
    crossable: false,
  },
};

export const NoStartIcon: Story = {
  args: {
    size: 'md',
    label: 'Chip',
    startIcon: false,
    disabled: false,
    endIcon: false,
    error: false,
    crossable: true,
  },
};
