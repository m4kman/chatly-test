import type { Meta, StoryObj } from '@storybook/react';

import { ChatItemTemplate } from '@/components/chat-item/chat-item.template';

const meta = {
  title: 'Components/ChatItem',
  component: ChatItemTemplate,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ChatItemTemplate>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
  parameters: {
    nextjs: {
      appDirectory: true,
    },
  },
};
