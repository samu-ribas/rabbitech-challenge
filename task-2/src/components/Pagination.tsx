interface PaginationProps {
  page: number;
  totalPages: number;
  total: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ page, totalPages, total, onPageChange }: PaginationProps) {
  return (
    <nav className="pagination" aria-label="Paginação de leads">
      <span className="pagination-summary">
        Página <strong>{page}</strong> de <strong>{totalPages}</strong> · {total} {total === 1 ? 'lead' : 'leads'}
      </span>
      <div className="pagination-actions">
        <button
          className="button button-secondary"
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
        >
          Anterior
        </button>
        <button
          className="button button-secondary"
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
        >
          Próxima
        </button>
      </div>
    </nav>
  );
}
