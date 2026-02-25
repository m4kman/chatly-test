import type { Meta, StoryObj } from '@storybook/react';

import { PromptBoxTemplate } from '@/components/prompt-box/prompt-box.template';

const meta = {
  title: 'Components/PromptBox',
  component: PromptBoxTemplate,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof PromptBoxTemplate>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
