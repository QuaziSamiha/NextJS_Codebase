//* TABLE COMPONENT TYPES

import type { ColumnDef, Table } from "@tanstack/react-table";
import type { Dispatch, SetStateAction } from "react";

export interface ICustomTable<T extends object> {
  data: T[];
  columns: ColumnDef<T, unknown>[];
  isLoading?: boolean;
  pageCount?: number;
  totalItems?: number;
  pageSize?: number;
  onPageChange?: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
  onSearchChange?: (value: string) => void;
  onSortChange?: (field: string, order: "asc" | "desc") => void;
  searchPlaceholder?: string;
  showSearchbar?: boolean;
}

export interface ITablePagination<T extends object> {
  table: Table<T>;
  totalItems?: number;
  isLoading?: boolean;
}

export interface ITableModals<T> {
  viewData?: T;
  editData?: T;
  deleteData?: T;
  modals: {
    view: boolean;
    edit: boolean;
    delete: boolean;
  };
  setModal: {
    view: Dispatch<SetStateAction<boolean>>;
    edit: Dispatch<SetStateAction<boolean>>;
    delete: Dispatch<SetStateAction<boolean>>;
  };
  handleView: (rowData: T) => void;
  handleEdit: (rowData: T) => void;
  handleDelete: (rowData: T) => void;
  resetModals: () => void;
}
