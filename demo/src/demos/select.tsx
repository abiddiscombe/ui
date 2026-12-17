import { Button } from "@ui/elements/core/button";
import {
  Select,
  SelectContent,
  SelectIcon,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@ui/elements/core/select";

export default function SelectDemo() {
  return (
    <Select defaultValue="one">
      <SelectTrigger asChild>
        <Button className="min-w-40">
          <SelectValue />
          <SelectIcon />
        </Button>
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="one">Option one</SelectItem>
        <SelectItem value="two">Option two</SelectItem>
      </SelectContent>
    </Select>
  );
}
