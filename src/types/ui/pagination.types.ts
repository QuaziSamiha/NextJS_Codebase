//* PAGINATION COMPONENT TYPES

export interface IPaginationMetaData {
  totalItems: number;
  itemCount: number;
  itemsPerPage: number;
  totalPages: number;
  currentPage: number;
}

export interface IPagination {
  metaData: IPaginationMetaData;
  onPageChange: (page: number) => void;
  isLoading?: boolean;
}
