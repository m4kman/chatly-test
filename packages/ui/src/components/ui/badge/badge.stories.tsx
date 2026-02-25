import type { Meta, StoryObj } from '@storybook/react';

import { Badge } from '.';

const meta = {
  title: 'Components/ui/Badge',
  component: Badge,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: {
        type: 'radio',
      },
      options: [
        'neutral-default',
        'neutral-strong',
        'brand-on-surface',
        'primary',
        'brand-on-image',
        'neutral-over-image',
      ],
    },
    size: {
      control: {
        type: 'radio',
      },
      options: ['sm', 'md'],
    },
    disabled: {
      control: 'boolean',
    },
    children: {
      control: 'text',
    },
    className: {
      control: 'text',
    },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    variant: 'neutral-subtle',
    size: 'md',
    children: 'Badge',
  },
};

export const Small: Story = {
  args: {
    variant: 'neutral-subtle',
    size: 'sm',
    children: 'Badge',
  },
};

export const Medium: Story = {
  args: {
    variant: 'neutral-subtle',
    size: 'md',
    children: 'Badge',
  },
};

export const Disabled: Story = {
  args: {
    variant: 'neutral-subtle',
    size: 'md',
    children: 'Disabled Badge',
    disabled: true,
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-4">
        <div className="text-label-sm text-secondary">Medium (md):</div>
        <Badge variant="neutral-subtle" size="md">
          Default
        </Badge>
        <Badge variant="neutral-strong" size="md">
          Strong
        </Badge>
        <Badge variant="brand-on-surface" size="md">
          Brand Tinted
        </Badge>
        <Badge variant="primary" size="md">
          Primary
        </Badge>
        <Badge variant="brand-on-image" size="md">
          Brand
        </Badge>
        <Badge variant="neutral-on-image" size="md">
          Over Image
        </Badge>
      </div>
      <div className="flex flex-wrap gap-4">
        <div className="text-label-sm text-secondary">Small (sm):</div>
        <Badge variant="neutral-subtle" size="sm">
          Default
        </Badge>
        <Badge variant="neutral-strong" size="sm">
          Strong
        </Badge>
        <Badge variant="brand-on-surface" size="sm">
          Brand Tinted
        </Badge>
        <Badge variant="primary" size="sm">
          Primary
        </Badge>
        <Badge variant="brand-on-image" size="sm">
          Brand
        </Badge>
        <Badge variant="neutral-on-image" size="sm">
          Over Image
        </Badge>
      </div>
    </div>
  ),
};

export const AllVariantsDisabled: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Badge variant="neutral-subtle" disabled>
        Default
      </Badge>
      <Badge variant="neutral-strong" disabled>
        Strong
      </Badge>
      <Badge variant="brand-on-surface" disabled>
        Brand Tinted
      </Badge>
      <Badge variant="primary" disabled>
        Primary
      </Badge>
      <Badge variant="brand-on-image" disabled>
        Brand
      </Badge>
      <Badge variant="neutral-on-image" disabled>
        Over Image
      </Badge>
    </div>
  ),
};

export const Interactive: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Badge variant="neutral-subtle">Enabled</Badge>
      <Badge variant="neutral-subtle" disabled>
        Disabled
      </Badge>
    </div>
  ),
};
