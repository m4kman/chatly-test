import type { Meta, StoryObj } from '@storybook/react';

import { TabsTemplate } from './tabs.template';

const meta = {
  title: 'Components/Ui/Tabs',
  component: TabsTemplate,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: {
        type: 'radio',
      },
      options: ['sm', 'md', 'lg'],
    },
    variant: {
      control: {
        type: 'radio',
      },
      options: ['brand', 'primary', 'secondary', 'secondary-variant'],
    },
    showStartSlot: {
      control: {
        type: 'boolean',
      },
    },
    showEndSlot: {
      control: {
        type: 'boolean',
      },
    },
  },
} satisfies Meta<typeof TabsTemplate>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    size: 'md',
    variant: 'primary',
    showStartSlot: false,
    showEndSlot: false,
  },
};

export const Small: Story = {
  args: {
    size: 'sm',
    variant: 'primary',
  },
};

export const Medium: Story = {
  args: {
    size: 'md',
    variant: 'primary',
  },
};

export const Large: Story = {
  args: {
    size: 'lg',
    variant: 'primary',
  },
};

export const Brand: Story = {
  args: {
    size: 'md',
    variant: 'brand',
  },
};

export const Primary: Story = {
  args: {
    size: 'md',
    variant: 'primary',
  },
};

export const Secondary: Story = {
  args: {
    size: 'md',
    variant: 'secondary',
  },
};

export const SecondaryVariant: Story = {
  args: {
    size: 'md',
    variant: 'secondary-variant',
  },
};
