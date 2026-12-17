import { Button } from "@ui/elements/core/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@ui/elements/core/collapsible";

export default function CollapsibleDemo() {
  return (
    <Collapsible className="grid gap-3">
      <CollapsibleTrigger asChild>
        <Button variant="secondary">Toggle details</Button>
      </CollapsibleTrigger>
      <CollapsibleContent className="text-sm">A collapsible section.</CollapsibleContent>
    </Collapsible>
  );
}
