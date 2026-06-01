import { ReactNode } from 'react';
export default function RightPanel({ title, children }: { title?: string; children?: ReactNode }) { return <aside className="right-panel stack">{title && <h2>{title}</h2>}{children}</aside>; }
