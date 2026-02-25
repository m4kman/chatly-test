import type { Meta, StoryObj } from '@storybook/react';

import { AccordionTemplate } from './accordion.template';

const meta = {
  title: 'Components/Ui/Accordion',
  component: AccordionTemplate,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof AccordionTemplate>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
