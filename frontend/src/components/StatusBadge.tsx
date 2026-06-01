export default function StatusBadge({ value, tone }: { value?: string; tone?: string }) { const v = value || tone || 'DRAFT'; return <span className={`badge ${tone || v}`}>{value || tone}</span>; }
