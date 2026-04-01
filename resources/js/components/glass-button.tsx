import type { ButtonHTMLAttributes } from 'react';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost';
    isLoading?: boolean;
}

export default function GlassButton({
    className = '',
    variant = 'primary',
    isLoading = false,
    children,
    ...props
}: Props) {
    const variants = {
        primary: 'bg-white text-indigo-950 shadow-lg shadow-white/10 hover:bg-white/90',
        secondary: 'bg-white/10 text-white border border-white/10 hover:bg-white/20',
        ghost: 'bg-transparent text-white/50 hover:text-white',
    };

    return (
        <button
            {...props}
            disabled={isLoading || props.disabled}
            className={`text-mono w-full rounded-xl py-4 text-sm font-bold transition-all disabled:opacity-70 ${variants[variant]} ${className}`}
        >
            {isLoading ? 'Processing...' : children}
        </button>
    );
}
