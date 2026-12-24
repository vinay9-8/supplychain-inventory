import { useId, useMemo, useState } from 'react';

const PAGE_SIZE = 6;

export default function DataTable({ columns, rows, title }) {
  const searchId = useId();
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const filtered = useMemo(() => rows.filter((row) =>
    columns.some((column) => String(row[column.key] ?? '').toLowerCase().includes(query.trim().toLowerCase()))
  ), [columns, rows, query]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const active = Math.min(page, totalPages);
  const offset = (active - 1) * PAGE_SIZE;

  return (
    <section className="card border-0 shadow-sm h-100 data-card">
      <div className="card-body">
        <div className="data-heading">
          <h5 className="card-title mb-0">{title}</h5>
          <span className="record-count">{filtered.length} records</span>
        </div>
        <label htmlFor={searchId} className="visually-hidden">Search {title}</label>
        <input id={searchId} className="form-control form-control-sm mt-3 mb-3" type="search"
          placeholder={`Search ${title.toLowerCase()}…`} value={query}
          onChange={(event) => { setQuery(event.target.value); setPage(1); }} />
        <div className="table-responsive">
          <table className="table table-sm align-middle">
            <thead><tr>{columns.map((column) => <th key={column.key} scope="col">{column.label}</th>)}</tr></thead>
            <tbody>
              {filtered.slice(offset, offset + PAGE_SIZE).map((row, index) => (
                <tr key={`${title}-${offset + index}`}>
                  {columns.map((column) => <td key={column.key}>{row[column.key] ?? '—'}</td>)}
                </tr>
              ))}
              {!filtered.length && <tr><td colSpan={columns.length} className="text-muted text-center py-4">No matching records.</td></tr>}
            </tbody>
          </table>
        </div>
        <div className="d-flex justify-content-between align-items-center gap-2 mt-3">
          <button type="button" className="btn btn-outline-secondary btn-sm" disabled={active <= 1}
            onClick={() => setPage(active - 1)}>Previous</button>
          <span className="small text-muted" aria-live="polite">Page {active} of {totalPages}</span>
          <button type="button" className="btn btn-outline-secondary btn-sm" disabled={active >= totalPages}
            onClick={() => setPage(active + 1)}>Next</button>
        </div>
      </div>
    </section>
  );
}
