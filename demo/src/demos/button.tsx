import { Button } from "@ui/elements/core/button";

import type { DemoComponent } from "./types";

const ButtonDemo: DemoComponent = () => (
  <div className="flex flex-wrap items-center justify-center gap-3">
    <Button variant="primary">Primary</Button>
    <Button variant="secondary">Secondary</Button>
    <Button variant="ghost">Ghost</Button>
    <Button variant="destructive">Destructive</Button>
  </div>
);

ButtonDemo.onSurface = true;

export default ButtonDemo;
