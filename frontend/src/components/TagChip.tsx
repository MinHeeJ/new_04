export default function TagChip({ items = [] }: { items?: string[] }) { return <div className="tags">{items.map((item) => <span className="badge blue" key={item}>{item}</span>)}</div>; }
