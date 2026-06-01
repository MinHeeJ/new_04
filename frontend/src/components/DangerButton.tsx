import { ButtonHTMLAttributes } from 'react';
export default function DangerButton(props: ButtonHTMLAttributes<HTMLButtonElement> & { label?: string }) { const { label, className = '', children, ...rest } = props; return <button {...rest} className={`btn btn-danger ${className}`}>{children || label}</button>; }
