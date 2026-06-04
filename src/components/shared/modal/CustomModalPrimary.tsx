import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { ICustomModalPrimary } from "@/types/share-component.type";

export default function CustomModalPrimary({
  open,
  onOpenChange,
  footerRequired,
  dialogHeight = "max-h-[80vh]",
  dialogWidth = "w-[60vw]",
  children,
}: ICustomModalPrimary) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <VisuallyHidden>
        <DialogTrigger asChild>
          <button>Open</button>
        </DialogTrigger>
      </VisuallyHidden>

      <DialogContent
        className={`${dialogWidth} ${dialogHeight} overflow-y-auto overflow-x-hidden mt-8`}
        style={{
          background: "oklch(0.10 0.022 340)",
          backdropFilter: "blur(32px) saturate(200%)",
          WebkitBackdropFilter: "blur(32px) saturate(200%)",
          border: "1px solid oklch(1 0 0 / 0.10)",
          boxShadow: "0 24px 64px oklch(0 0 0 / 0.65), inset 0 1px 0 oklch(1 0 0 / 0.10)",
          borderRadius: "1.25rem",
        }}
      >
        <VisuallyHidden>
          <DialogTitle>Dialog</DialogTitle>
        </VisuallyHidden>
        {children}
      </DialogContent>

      {footerRequired && (
        <DialogFooter className="flex items-end justify-end gap-3 px-6 pb-5">
          <DialogClose asChild>
            <button
              type="button"
              className="btn-glass-outline rounded-xl px-5 py-2.5 text-sm"
            >
              Close
            </button>
          </DialogClose>
        </DialogFooter>
      )}
    </Dialog>
  );
}
