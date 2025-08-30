import { Pagination } from "@mui/material";

export default function PaginationComponent(
    {
        totalItems,
        itemsPerPage,
        onSetSkip
    }: {
        totalItems: number,
        itemsPerPage: number,
        onSetSkip: (skip: number) => void
    }) {
        const pageCount = Math.ceil(totalItems / itemsPerPage);

  return (
    <Pagination count={pageCount} onChange={(event, page) => onSetSkip((page - 1) * itemsPerPage)} />
  );
}
