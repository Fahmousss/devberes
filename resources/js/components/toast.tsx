import { usePage } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, X, AlertCircle } from 'lucide-react';
import { useEffect, useState } from 'react';

interface FlashProps {
    success?: string | null;
    error?: string | null;
    info?: string | null;
    warning?: string | null;
}

export default function Toast() {
    const { flash } = usePage<{ flash: FlashProps }>().props;
    const [isVisible, setIsVisible] = useState(false);
    const [message, setMessage] = useState<string | null>(null);
    const [type, setType] = useState<'success' | 'error' | 'info' | 'warning'>('success');

    useEffect(() => {
        if (flash.success) {
            setMessage(flash.success);
            setType('success');
            setIsVisible(true);
        } else if (flash.error) {
            setMessage(flash.error);
            setType('error');
            setIsVisible(true);
        } else if (flash.info) {
            setMessage(flash.info);
            setType('info');
            setIsVisible(true);
        } else if (flash.warning) {
            setMessage(flash.warning);
            setType('warning');
            setIsVisible(true);
        }
    }, [flash]);

    useEffect(() => {
        const handleToastEvent = (event: CustomEvent<ToastEventDetails>) => {
            setMessage(event.detail.message);
            setType(event.detail.type);
            setIsVisible(true);
        };

        window.addEventListener(
            'toast-message',
            handleToastEvent as EventListener,
        );

        return () => {
            window.removeEventListener(
                'toast-message',
                handleToastEvent as EventListener,
            );
        };
    }, []);

    useEffect(() => {
        if (isVisible) {
            const timer = setTimeout(() => {
                setIsVisible(false);
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [isVisible]);

    const icons = {
        success: <CheckCircle2 className="text-emerald-400" size={20} />,
        error: <AlertCircle className="text-red-400" size={20} />,
        info: <Info className="text-blue-400" size={20} />,
        warning: <AlertCircle className="text-amber-400" size={20} />,
    };

    const colors = {
        success: 'border-emerald-500/20 bg-emerald-500/10',
        error: 'border-red-500/20 bg-red-500/10',
        info: 'border-blue-500/20 bg-blue-500/10',
        warning: 'border-amber-500/20 bg-amber-500/10',
    };

    return (
        <AnimatePresence>
            {isVisible && message && (
                <motion.div
                    initial={{ opacity: 0, y: -20, x: '-50%' }}
                    animate={{ opacity: 1, y: 0, x: '-50%' }}
                    exit={{ opacity: 0, y: -20, x: '-50%' }}
                    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                    className={`fixed top-8 left-1/2 z-[100] flex min-w-[320px] items-center gap-4 rounded-2xl border p-4 backdrop-blur-xl transition-all shadow-2xl ${colors[type]}`}
                >
                    <div className="flex-shrink-0">
                        {icons[type]}
                    </div>
                    <div className="flex-1">
                        <p className="text-serif text-sm font-medium text-white">
                            {message}
                        </p>
                    </div>
                    <button
                        onClick={() => setIsVisible(false)}
                        className="flex-shrink-0 text-white/40 transition-colors hover:text-white"
                    >
                        <X size={18} />
                    </button>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

// Client-side Toast Utility
interface ToastEventDetails {
    message: string;
    type: 'success' | 'error' | 'info' | 'warning';
}

function dispatchToast(message: string, type: ToastEventDetails['type']) {
    const event = new CustomEvent('toast-message', {
        detail: { message, type },
    });
    window.dispatchEvent(event);
}

export const toast = {
    success: (message: string) => dispatchToast(message, 'success'),
    error: (message: string) => dispatchToast(message, 'error'),
    info: (message: string) => dispatchToast(message, 'info'),
    warning: (message: string) => dispatchToast(message, 'warning'),
};
