export default function LoadingSkeleton({ rows = 3 }: { rows?: number }) { return <div className="stack">{Array.from({ length: rows }).map((_, i) => <div key={i} className="skeleton" />)}</div>; }
