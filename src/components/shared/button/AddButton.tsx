import { IAddButton } from "@/types/share-component.type";
import { MdAdd } from "react-icons/md";

export default function AddButton({ label, setOpen }: IAddButton) {
  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      className="btn-maroon flex items-center justify-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold tracking-wide"
    >
      <MdAdd className="w-4 h-4 text-white" aria-hidden="true" />
      {label}
    </button>
  );
}
