import { Avatar } from "@ui/elements/core/avatar";

export default function AvatarDemo() {
  return (
    <div className="flex items-center gap-3">
      <Avatar size="sm">A</Avatar>
      <Avatar size="md">UI</Avatar>
      <Avatar size="lg" shape="square">
        B
      </Avatar>
    </div>
  );
}
