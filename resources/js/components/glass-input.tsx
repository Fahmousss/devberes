import type { InputHTMLAttributes} from 'react';
import { forwardRef } from 'react';

interface Props extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

const GlassInput = forwardRef<HTMLInputElement, Props>(
    ({ className = '', label, error, ...props }, ref) => {
        return (
            <div className={`w-full ${className}`}>
                {label && (
                    <label className="text-mono mb-2 block text-[10px] tracking-wider text-white/40 uppercase">
                        {label}
                    </label>
                )}
                <div className="relative">
                    <input
                        {...props}
                        ref={ref}
                        className={`text-serif w-full border-b bg-transparent py-3 text-lg text-white transition-all placeholder:text-white/20 focus:border-white focus:outline-none disabled:opacity-50 ${error ? 'border-red-500/50' : 'border-white/20'
                            }`}
                    />
                </div>
                {error && (
                    <p className="mt-2 text-[10px] text-red-400">
                        {error}
                    </p>
                )}
            </div>
        );
    }
);

GlassInput.displayName = 'GlassInput';

export default GlassInput;
