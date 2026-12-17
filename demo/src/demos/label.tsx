import { InputText } from "@ui/elements/core/input-text";
import { Label } from "@ui/elements/core/label";

export default function LabelDemo() {
  return (
    <div className="w-64">
      <Label htmlFor="label-example">Name</Label>
      <InputText id="label-example" placeholder="Your name" />
    </div>
  );
}
