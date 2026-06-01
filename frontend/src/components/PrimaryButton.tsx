import { ButtonHTMLAttributes } from 'react';
export default function PrimaryButton(props: ButtonHTMLAttributes<HTMLButtonElement> & { label?: string; fullWidth?: boolean }) { const { label, fullWidth, className = '', children, ...rest } = props; return <button {...rest} className={`btn btn-primary ${fullWidth ? 'full-width' : ''} ${className}`}>{children || label}</button>; }
