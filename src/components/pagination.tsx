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

        const handlePageChange = (_event: React.ChangeEvent<unknown>, page: number) => {
            onSetSkip((page - 1) * itemsPerPage);
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        };

  return (
    <Pagination count={pageCount} onChange={handlePageChange} />
  );
}
