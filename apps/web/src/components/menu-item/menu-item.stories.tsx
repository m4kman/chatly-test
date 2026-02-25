import type { Meta, StoryObj } from '@storybook/react';

import { MenuItemTemplate } from './menu-item.template';

const meta = {
  title: 'Components/MenuItem',
  component: MenuItemTemplate,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    isActive: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
    size: {
      control: {
        type: 'radio',
      },
      options: ['sm', 'md', 'lg', 'xl'],
    },
  },
} satisfies Meta<typeof MenuItemTemplate>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    isActive: false,
    disabled: false,
    size: 'md',
  },
  parameters: {
    nextjs: {
      appDirectory: true,
    },
  },
};

export const Small: Story = {
  args: {
    isActive: false,
    disabled: false,
    size: 'sm',
  },
  parameters: {
    nextjs: {
      appDirectory: true,
    },
  },
};

export const Medium: Story = {
  args: {
    isActive: false,
    disabled: false,
    size: 'md',
  },
  parameters: {
    nextjs: {
      appDirectory: true,
    },
  },
};

export const Large: Story = {
  args: {
    isActive: false,
    disabled: false,
    size: 'lg',
  },
  parameters: {
    nextjs: {
      appDirectory: true,
    },
  },
};

export const ExtraLarge: Story = {
  args: {
    isActive: false,
    disabled: false,
    size: 'xl',
  },
  parameters: {
    nextjs: {
      appDirectory: true,
    },
  },
};

export const Active: Story = {
  args: {
    isActive: true,
    disabled: false,
    size: 'md',
  },
  parameters: {
    nextjs: {
      appDirectory: true,
    },
  },
};

export const Disabled: Story = {
  args: {
    isActive: false,
    disabled: true,
    size: 'md',
  },
  parameters: {
    nextjs: {
      appDirectory: true,
    },
  },
};
