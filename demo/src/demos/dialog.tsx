import { Button } from "@ui/elements/core/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "@ui/elements/core/dialog";

export default function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="primary">Open dialog</Button>
      </DialogTrigger>
      <DialogPortal>
        <DialogOverlay />
        <DialogContent>
          <DialogTitle>Dialog</DialogTitle>
          <DialogDescription>A simple dialog example.</DialogDescription>
          <DialogTrigger asChild>
            <Button>Close</Button>
          </DialogTrigger>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  );
}
