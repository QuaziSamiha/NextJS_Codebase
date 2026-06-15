//* MODAL COMPONENT TYPES

import type { ReactNode } from "react";

export interface ICustomModalPrimary {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  footerButton?: ReactNode;
  footerRequired?: boolean;
  dialogWidth?: string;
  dialogHeight?: string;
  children: ReactNode;
}

export interface IModal {
  setOpen?: (open: boolean) => void;
  refetch?: () => void;
  onClose?: () => void;
  data?: unknown;
  isLoading?: boolean;
}
