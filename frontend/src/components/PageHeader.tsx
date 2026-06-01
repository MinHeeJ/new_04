import { ReactNode } from 'react';

type Props = { title?: string; subtitle?: string; variant?: string; actions?: ReactNode; primaryAction?: string; secondaryAction?: string; onPrimary?: () => void; onSecondary?: () => void; meta?: ReactNode; children?: ReactNode; };
export default function PageHeader({ title, subtitle, variant, actions, primaryAction, secondaryAction, onPrimary, onSecondary, meta, children }: Props) {
  return <header className={`page-header ${variant || ''}`}>
    <div><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}{meta && <p>{meta}</p>}{children}</div>
    <div className="header-buttons">{secondaryAction && <button className="btn btn-secondary" onClick={onSecondary}>{secondaryAction}</button>}{primaryAction && <button className="btn btn-primary" onClick={onPrimary}>{primaryAction}</button>}{actions}</div>
  </header>;
}
