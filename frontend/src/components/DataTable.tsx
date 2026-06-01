import LoadingSkeleton from './LoadingSkeleton';
import EmptyState from './EmptyState';
import ErrorState from './ErrorState';
import StatusBadge from './StatusBadge';

type Column = { key: string; label: string; render?: string };
export default function DataTable({ data = [], columns = [], loading, error, actions }: { data?: any[]; columns: Column[]; loading?: boolean; error?: string | null; actions?: (row: any) => any }) {
  if (loading) return <LoadingSkeleton rows={4} />;
  if (error) return <ErrorState message={error} />;
  if (!data.length) return <EmptyState />;
  return <div className="table-wrap"><table><thead><tr>{columns.map((col) => <th key={col.key}>{col.label}</th>)}</tr></thead><tbody>{data.map((row, i) => <tr key={row.code || i}>{columns.map((col) => <td key={col.key}>{col.key === 'actions' ? actions?.(row) : col.render === 'StatusBadge' ? <StatusBadge value={row[col.key]} /> : row[col.key]}</td>)}</tr>)}</tbody></table></div>;
}
