import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  totalItems,
  itemsPerPage,
}) {
  if (totalPages <= 1) return null;

  const start = (currentPage - 1) * itemsPerPage + 1;
  const end = Math.min(currentPage * itemsPerPage, totalItems);

  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push('...');

      const rangeStart = Math.max(2, currentPage - 1);
      const rangeEnd = Math.min(totalPages - 1, currentPage + 1);
      for (let i = rangeStart; i <= rangeEnd; i++) pages.push(i);

      if (currentPage < totalPages - 2) pages.push('...');
      pages.push(totalPages);
    }
    return pages;
  };

  const btnBase =
    'inline-flex items-center justify-center h-9 min-w-[36px] rounded-lg text-sm font-medium transition-colors';

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-4">
      <p className="text-sm text-bodytext">
        Mostrando {start}-{end} de {totalItems} resultados
      </p>
      <div className="flex items-center gap-1">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className={`${btnBase} px-2 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed text-bodytext`}
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        {/* Page numbers - hidden on small screens */}
        <div className="hidden sm:flex items-center gap-1">
          {getPageNumbers().map((page, i) =>
            page === '...' ? (
              <span key={`dots-${i}`} className="px-2 text-bodytext">...</span>
            ) : (
              <button
                key={page}
                onClick={() => onPageChange(page)}
                className={`${btnBase} ${
                  page === currentPage
                    ? 'bg-primary text-white'
                    : 'hover:bg-gray-100 text-dark'
                }`}
              >
                {page}
              </button>
            )
          )}
        </div>

        {/* Mobile page indicator */}
        <span className="sm:hidden text-sm text-bodytext px-2">
          {currentPage} / {totalPages}
        </span>

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className={`${btnBase} px-2 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed text-bodytext`}
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
