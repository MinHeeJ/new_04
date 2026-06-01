import { ReactNode } from 'react';
export default function SectionCard({ title, actionLabel, layout, children, width, brand, placement }: { title?: string; actionLabel?: string; layout?: string; children?: ReactNode; width?: string; brand?: string; placement?: string; }) {
  const cls = placement === 'center' ? 'center-card' : 'section-card';
  return <section className={cls} style={{ width }}>
    {brand && <div className="muted" style={{ marginBottom: 8 }}>{brand}</div>}
    {title && <div className="section-card-header"><h2>{title}</h2>{actionLabel && <button className="btn btn-secondary">{actionLabel}</button>}</div>}
    <div className={layout || ''}>{children}</div>
  </section>;
}
