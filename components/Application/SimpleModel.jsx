import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";

export const SimpleModel = ({
  children,
  title,
  setReviewId,
  open,
  setOpen,
  trigger,
  icon: Icon,
  className,
}) => {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild className="w-full">
        <Button
          onClick={() => setReviewId && setReviewId(null)}
          variant="outline"
        >
          {trigger}
        </Button>
      </DialogTrigger>
      <DialogContent
        className={cn("lg:max-w-1/2 max-h-screen overflow-scroll", className)}
      >
        <DialogHeader>
          <DialogTitle className={"text-2xl"}>{title}</DialogTitle>
          <DialogDescription />
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  );
};
