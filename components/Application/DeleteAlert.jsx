import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";

export const DeleteAlert = ({
  onConfirm,
  icon: Icon,
  label,
  title,
  message,
  confirmLabel,
  cancelLabel,
  triggerClassName,
  triggerLabel,
  labelClassName,
  isButton = true,
}) => {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        {isButton ? (
          <Button
            variant={"outline"}
            aria-label={triggerLabel || label || "মুছে ফেলুন"}
            className={cn(
              "flex cursor-pointer items-center justify-center text-red-500 transition hover:text-red-600",
              triggerClassName,
            )}
          >
            {Icon && <Icon size={16} />}
            {label && <span className={cn("text-base", labelClassName)}>{label}</span>}
          </Button>
        ) : (
          <div
            className={cn(
              "flex cursor-pointer items-center gap-3 px-2 text-red-500 transition hover:text-red-600",
              triggerClassName,
            )}
          >
            {Icon && <Icon size={16} />}
            {label && <span className={cn("text-base", labelClassName)}>{label}</span>}
          </div>
        )}
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {title || "Are you absolutely sure?"}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {message ||
              "This action cannot be undone. This will permanently delete your account from our servers."}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className="cursor-pointer">
            {cancelLabel || "Close"}
          </AlertDialogCancel>
          <AlertDialogAction className="cursor-pointer" onClick={onConfirm}>
            {confirmLabel || "Continue"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
