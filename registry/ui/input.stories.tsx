import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "./input";

const meta = {
  title: "Registry/Input",
  component: Input,
  args: { "aria-label": "名前", placeholder: "名前を入力" },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Disabled: Story = { args: { disabled: true, defaultValue: "編集できません" } };
export const Invalid: Story = { args: { "aria-invalid": true, defaultValue: "invalid" } };
export const File: Story = { args: { type: "file", "aria-label": "ファイル" } };
