import type { ComponentType } from "react";

export type DemoComponent = ComponentType & {
  onSurface?: boolean;
};
