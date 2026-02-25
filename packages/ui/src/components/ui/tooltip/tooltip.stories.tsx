import type { Meta, StoryObj } from '@storybook/react';

import { TooltipTemplate } from './tooltip.template';

const meta = {
  title: 'Components/Ui/Tooltip',
  component: TooltipTemplate,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: {
        type: 'radio',
      },
      options: ['sm', 'md'],
    },
  },
} satisfies Meta<typeof TooltipTemplate>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    size: 'md',
  },
};

export const Small: Story = {
  args: {
    size: 'sm',
  },
};

export const Medium: Story = {
  args: {
    size: 'md',
  },
};
