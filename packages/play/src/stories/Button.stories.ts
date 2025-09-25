import { type Meta, type StoryObj, type ArgTypes } from "@storybook/vue3-vite";

import { MomoButton } from "momo-kawaii";

type Story = StoryObj<typeof MomoButton> & { argTypes?: ArgTypes };

const meta: Meta<typeof MomoButton> = {
  title: "Example/Button",
  component: MomoButton,
  subcomponents: { ButtonGroup: MomoButton },
  tags: ["autodocs"],
  argTypes: {
    type: {
      control: { type: "select" },
      options: ["primary", "success", "warning", "danger", "info", ""],
    },
    size: {
      control: { type: "select" },
      options: ["large", "default", "small", ""],
    },
    disabled: {
      control: "boolean",
    },
    loading: {
      control: "boolean",
    },
    useThrottle: {
      control: "boolean",
    },
    throttleDuration: {
      control: "number",
    },
    autofocus: {
      control: "boolean",
    },
    tag: {
      control: { type: "select" },
      options: ["button", "a", "div"],
    },
    nativeType: {
      control: { type: "select" },
      options: ["button", "submit", "reset", ""],
    },
    icon: {
      control: { type: "text" },
    },
    loadingIcon: {
      control: { type: "text" },
    },
    onClick: { action: "clicked" },
  },
};

const container = (val: string) => `
<div style="margin: 5px;">
  ${val}
</div>
`;

export const Default: Story & { args: { content: string } } = {
  argTypes: { content: { control: "text" } },
  args: {
    type: "primary",
    content: "Button",
    useThrottle: true,
  },
  render: (args: any) => ({
    components: { MomoButton },
    setup() {
      return { args };
    },
    template: container(
      '<MomoButton v-bind="args">{{ args.content }}</MomoButton>'
    ),
  }),
};

export default meta;
