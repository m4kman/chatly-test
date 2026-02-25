import type { Meta, StoryObj } from '@storybook/react';

import { ChatPresetTemplate } from './chat-preset-template';

const meta = {
  title: 'Components/ChatPreset',
  component: ChatPresetTemplate,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ChatPresetTemplate>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
