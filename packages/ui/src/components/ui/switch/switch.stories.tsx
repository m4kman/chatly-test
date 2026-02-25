import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';

import { Switch } from './index';

const meta = {
  title: 'Components/UI/Switch',
  component: Switch,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Size of the switch',
      defaultValue: 'md',
    },
    animate: {
      control: 'boolean',
      description: 'Enable animation on interaction',
      defaultValue: true,
    },
    disabled: {
      control: 'boolean',
      description: 'Disable the switch',
      defaultValue: false,
    },
    checked: {
      control: 'boolean',
      description: 'Controlled checked state',
    },
  },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

// Wrapper component for controlled state
const SwitchWrapper = ({
  checked,
  ...args
}: React.ComponentProps<typeof Switch>) => {
  const [checkedState, setChecked] = useState(checked ?? false);

  return (
    <Switch {...args} checked={checkedState} onCheckedChange={setChecked} />
  );
};

export const Default: Story = {
  render: (args) => <SwitchWrapper {...args} />,
  args: {
    size: 'md',
    animate: true,
    disabled: false,
  },
};

export const Small: Story = {
  render: (args) => <SwitchWrapper {...args} />,
  args: {
    size: 'sm',
    animate: true,
    disabled: false,
  },
};

export const Large: Story = {
  render: (args) => <SwitchWrapper {...args} />,
  args: {
    size: 'lg',
    animate: true,
    disabled: false,
  },
};

export const Checked: Story = {
  render: (args) => <SwitchWrapper {...args} />,
  args: {
    size: 'md',
    animate: true,
    disabled: false,
    checked: true,
  },
};

export const Disabled: Story = {
  render: (args) => <SwitchWrapper {...args} />,
  args: {
    size: 'md',
    animate: true,
    disabled: true,
  },
};

export const DisabledChecked: Story = {
  render: (args) => <SwitchWrapper {...args} />,
  args: {
    size: 'md',
    animate: true,
    disabled: true,
    checked: true,
  },
};

export const WithoutAnimation: Story = {
  render: (args) => <SwitchWrapper {...args} />,
  args: {
    size: 'md',
    animate: false,
    disabled: false,
  },
};

export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <span className="w-16 text-sm">Small:</span>
        <SwitchWrapper size="sm" />
      </div>
      <div className="flex items-center gap-4">
        <span className="w-16 text-sm">Medium:</span>
        <SwitchWrapper size="md" />
      </div>
      <div className="flex items-center gap-4">
        <span className="w-16 text-sm">Large:</span>
        <SwitchWrapper size="lg" />
      </div>
    </div>
  ),
};
