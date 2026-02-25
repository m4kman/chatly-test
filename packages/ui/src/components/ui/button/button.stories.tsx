import type { Meta, StoryObj } from '@storybook/react';
import { CircleIcon } from '@repo/icons/circle';

import { Button } from './index';

const meta = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'onClick' },
    disabled: {
      control: 'boolean',
    },
    variant: {
      control: {
        type: 'radio',
      },
      options: [
        'primary',
        'secondary',
        'tertiary',
        'brand',
        'brand-tonal',
        'outline',
        'ghost',
        'ghost-variant',
        'info',
        'success',
        'warning',
        'error',
        'inverse',
        'on-image',
        'icon-outline',
        'icon-ghost-tertiary',
        'icon-ghost-secondary',
        'icon-tertiary',
        'icon-primary',
        'icon-brand',
        'icon-secondary',
      ],
    },
    children: {
      control: { type: 'object' },
    },
    size: {
      control: {
        type: 'radio',
      },
      options: [
        'xs',
        'sm',
        'md',
        'lg',
        'xl',
        'icon-xs',
        'icon-sm',
        'icon-md',
        'icon-lg',
        'icon-xl',
      ],
    },
    shape: {
      control: {
        type: 'radio',
      },
      options: ['rect', 'pill'],
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    variant: 'primary',
    children: 'Label',
    size: 'md',
    shape: 'rect',
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    children: 'Label',
    size: 'md',
    shape: 'rect',
  },
};

export const BrandTonal: Story = {
  args: {
    variant: 'brand-tonal',
    children: 'Label',
    size: 'md',
    shape: 'rect',
  },
};

export const Outline: Story = {
  args: {
    variant: 'outline',
    children: 'Label',
    size: 'md',
    shape: 'rect',
  },
};

export const Ghost: Story = {
  args: {
    variant: 'ghost',
    children: 'Label',
    size: 'md',
    shape: 'rect',
  },
};

export const GhostVariant: Story = {
  args: {
    variant: 'ghost-variant',
    children: 'Label',
    size: 'md',
    shape: 'rect',
  },
};

export const Success: Story = {
  args: {
    variant: 'success',
    children: 'Label',
    size: 'md',
    shape: 'rect',
  },
};

export const Warning: Story = {
  args: {
    variant: 'warning',
    children: 'Label',
    size: 'md',
    shape: 'rect',
  },
};

export const Error: Story = {
  args: {
    variant: 'error',
    children: 'Label',
    size: 'md',
    shape: 'rect',
  },
};

export const IconPrimary: Story = {
  args: {
    variant: 'primary',
    children: <CircleIcon className="size-4" />,
    size: 'icon-md',
    shape: 'rect',
  },
};

export const IconFilled: Story = {
  args: {
    variant: 'secondary',
    children: <CircleIcon className="size-4" />,
    size: 'icon-md',
    shape: 'rect',
  },
};

export const IconSubtle: Story = {
  args: {
    variant: 'ghost',
    children: <CircleIcon className="size-4" />,
    size: 'icon-md',
    shape: 'rect',
  },
};

export const IconGhostTertiary: Story = {
  args: {
    variant: 'icon-ghost-tertiary',
    children: <CircleIcon className="size-4" />,
    size: 'icon-md',
    shape: 'rect',
  },
};

export const IconGhostSecondary: Story = {
  args: {
    variant: 'icon-ghost-secondary',
    children: <CircleIcon className="size-4" />,
    size: 'icon-md',
    shape: 'rect',
  },
};

export const IconTertiary: Story = {
  args: {
    variant: 'icon-tertiary',
    children: <CircleIcon className="size-4" />,
    size: 'icon-md',
    shape: 'rect',
  },
};

export const IconBrand: Story = {
  args: {
    variant: 'icon-brand',
    children: <CircleIcon className="size-4" />,
    size: 'icon-md',
    shape: 'rect',
  },
};

export const IconSecondary: Story = {
  args: {
    variant: 'icon-secondary',
    children: <CircleIcon className="size-4" />,
    size: 'icon-md',
    shape: 'rect',
  },
};
