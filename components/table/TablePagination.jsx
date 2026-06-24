export default function TablePagination({
  page,
  totalPages,
  setPage,
}) {
  return (
    <div className="flex items-center justify-end gap-2 mt-6">

      <button
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
        className="border px-4 py-2 rounded-lg"
      >
        Prev
      </button>

      <span>
        {page} / {totalPages}
      </span>

      <button
        disabled={page === totalPages}
        onClick={() => setPage(page + 1)}
        className="border px-4 py-2 rounded-lg"
      >
        Next
      </button>

    </div>
  );
}