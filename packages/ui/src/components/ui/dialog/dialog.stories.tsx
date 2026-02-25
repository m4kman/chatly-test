import type { Meta, StoryObj } from '@storybook/react';

import { DialogTemplate } from './dialog.template';

const meta = {
  title: 'Components/Ui/Dialog',
  component: DialogTemplate,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof DialogTemplate>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
