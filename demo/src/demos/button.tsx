import { Button } from "@ui/elements/core/button";

const ButtonDemo = () => (
  <div className="flex flex-wrap items-center justify-center gap-3">
    <Button variant="primary">Primary</Button>
    <Button variant="secondary">Secondary</Button>
    <Button variant="ghost">Ghost</Button>
    <Button variant="destructive">Destructive</Button>
  </div>
);

ButtonDemo.onSurface = true;

export default ButtonDemo;
