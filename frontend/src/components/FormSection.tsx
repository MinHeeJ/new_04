import { FormEvent, ReactNode } from 'react';
export default function FormSection({ children, onSubmit }: { children?: ReactNode; onSubmit?: (event: FormEvent<HTMLFormElement>) => void }) { return <form className="form-grid" onSubmit={onSubmit}>{children}</form>; }
