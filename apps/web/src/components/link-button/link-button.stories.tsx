import type { Meta, StoryObj } from '@storybook/react';
import type { ReactElement } from 'react';

import type { LinkButtonProps } from './link-button.interface';

import { CircleIcon } from '@repo/icons/circle';
import { LinkButton } from './index';

interface LinkButtonStoryArgs extends Omit<
  LinkButtonProps,
  'startSlot' | 'endSlot'
> {
  showStartSlot?: boolean;
  showEndSlot?: boolean;
}

const meta: Meta<LinkButtonStoryArgs> = {
  title: 'Components/LinkButton',
  component: LinkButton,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'onClick' },
    size: {
      control: {
        type: 'radio',
      },
      options: ['xs', 'sm', 'md', 'lg'],
    },
    variant: {
      control: {
        type: 'radio',
      },
      options: ['primary', 'secondary', 'brand'],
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
  render: (args: LinkButtonStoryArgs): ReactElement => {
    const { showStartSlot, showEndSlot, size, ...rest } = args;

    const startSlotElement = showStartSlot ? <CircleIcon /> : null;
    const endSlotElement = showEndSlot ? <CircleIcon /> : null;

    return (
      <LinkButton
        {...rest}
        size={size}
        startSlot={startSlotElement}
        endSlot={endSlotElement}
        href="#"
      />
    );
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    variant: 'primary',
    children: 'Label',
    size: 'md',
    showStartSlot: false,
    showEndSlot: false,
  },
};

export const Primary: Story = {
  args: {
    variant: 'primary',
    children: 'Label',
    size: 'md',
    showStartSlot: false,
    showEndSlot: false,
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    children: 'Label',
    size: 'md',
    showStartSlot: false,
    showEndSlot: false,
  },
};

export const Brand: Story = {
  args: {
    variant: 'brand',
    children: 'Label',
    size: 'md',
    showStartSlot: false,
    showEndSlot: false,
  },
};

export const WithStartSlot: Story = {
  args: {
    variant: 'primary',
    children: 'Label',
    size: 'md',
    showStartSlot: true,
    showEndSlot: false,
  },
};

export const WithEndSlot: Story = {
  args: {
    variant: 'primary',
    children: 'Label',
    size: 'md',
    showStartSlot: false,
    showEndSlot: true,
  },
};

export const WithBothSlots: Story = {
  args: {
    variant: 'primary',
    children: 'Label',
    size: 'md',
    showStartSlot: true,
    showEndSlot: true,
  },
};

export const ExtraSmall: Story = {
  args: {
    variant: 'primary',
    children: 'Label',
    size: 'xs',
    showStartSlot: false,
    showEndSlot: false,
  },
};

export const Small: Story = {
  args: {
    variant: 'primary',
    children: 'Label',
    size: 'sm',
    showStartSlot: false,
    showEndSlot: false,
  },
};

export const Medium: Story = {
  args: {
    variant: 'primary',
    children: 'Label',
    size: 'md',
    showStartSlot: false,
    showEndSlot: false,
  },
};

export const Large: Story = {
  args: {
    variant: 'primary',
    children: 'Label',
    size: 'lg',
    showStartSlot: false,
    showEndSlot: false,
  },
};
