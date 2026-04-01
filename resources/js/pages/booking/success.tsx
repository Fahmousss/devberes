
import { Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import CustomCursor from '@/components/custom-cursor';
import { dashboard } from '@/routes';

export default function BookingSuccess() {
    return (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black font-sans text-white">
            <CustomCursor />

            {/* Background Ambience */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute top-[-20%] left-[-10%] h-[50%] w-[50%] rounded-full bg-emerald-500/20 blur-[120px]" />
                <div className="absolute right-[-10%] bottom-[-20%] h-[50%] w-[50%] rounded-full bg-emerald-600/10 blur-[120px]" />
            </div>

            <div className="relative z-10 mx-auto max-w-lg p-6 text-center">
                <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{
                        type: 'spring',
                        stiffness: 260,
                        damping: 20,
                        duration: 0.5
                    }}
                    className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-tr from-emerald-400 to-emerald-600 shadow-[0_0_50px_rgba(52,211,153,0.5)]"
                >
                    <Check size={48} className="text-white" strokeWidth={3} />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                >
                    <h1 className="text-serif mb-4 text-4xl font-bold text-white md:text-5xl">
                        Booking Confirmed!
                    </h1>
                    <p className="text-mono mb-10 text-lg text-white/60">
                        Thank you for your order. We've received your booking and will process it shortly.
                    </p>

                    <Link
                        href={dashboard()}
                        className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-white px-8 py-3 text-sm font-bold text-black transition-all hover:bg-white/90 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]"
                    >
                        <span className="relative z-10">Go to Dashboard</span>
                    </Link>
                </motion.div>
            </div>
        </div>
    );
}
