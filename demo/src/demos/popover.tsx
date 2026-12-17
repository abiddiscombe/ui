import { Button } from "@ui/elements/core/button";
import { Popover, PopoverContent, PopoverTrigger } from "@ui/elements/core/popover";

export default function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button>Open popover</Button>
      </PopoverTrigger>
      <PopoverContent className="p-3 text-sm">Popover content</PopoverContent>
    </Popover>
  );
}
