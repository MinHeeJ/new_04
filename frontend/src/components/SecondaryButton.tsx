import { ButtonHTMLAttributes } from 'react';
export default function SecondaryButton(props: ButtonHTMLAttributes<HTMLButtonElement> & { label?: string }) { const { label, className = '', children, ...rest } = props; return <button {...rest} className={`btn btn-secondary ${className}`}>{children || label}</button>; }
