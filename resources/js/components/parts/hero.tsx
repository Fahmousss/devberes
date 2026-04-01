import { motion } from 'framer-motion';

export default function Hero() {
    return (
        <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
            {/* Main Content */}
            <div className="relative z-10 px-6 text-center">
                {/* Staggered Text Reveal */}
                <motion.h1
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-serif mb-6 text-7xl leading-none text-white md:text-9xl lg:text-[12rem]"
                >
                    {'FINISH YOUR'.split('').map((char, i) => (
                        <motion.span
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.6,
                                delay: 0.3 + i * 0.03,
                                ease: [0.16, 1, 0.3, 1],
                            }}
                            style={{ display: 'inline-block' }}
                        >
                            {char === ' ' ? '\u00A0' : char}
                        </motion.span>
                    ))}
                    <br />
                    {'THESIS.'.split('').map((char, i) => (
                        <motion.span
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.6,
                                delay: 0.8 + i * 0.03,
                                ease: [0.16, 1, 0.3, 1],
                            }}
                            style={{ display: 'inline-block' }}
                        >
                            {char === ' ' ? '\u00A0' : char}
                        </motion.span>
                    ))}
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 1.2 }}
                    className="text-mono mx-auto max-w-2xl text-sm text-white/70 md:text-base"
                >
                    Premium IT Support & Consultation for Students.
                </motion.p>

                {/* CTA Button */}
                <motion.button
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 1.5 }}
                    whileHover={{
                        scale: 1.05,
                        backgroundColor: 'rgba(255, 255, 255, 0.15)',
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="glass-card text-mono mt-12 px-12 py-4 text-sm text-white"
                >
                    Start Your Journey
                </motion.button>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="absolute bottom-12 left-1/2 -translate-x-1/2"
            >
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: 'easeInOut',
                    }}
                    className="text-mono flex flex-col items-center gap-2 text-xs text-white/50"
                >
                    <span>SCROLL</span>
                    <svg width="20" height="30" viewBox="0 0 20 30" fill="none">
                        <rect
                            x="1"
                            y="1"
                            width="18"
                            height="28"
                            rx="9"
                            stroke="currentColor"
                            strokeWidth="2"
                        />
                        <motion.circle
                            cx="10"
                            cy="10"
                            r="3"
                            fill="currentColor"
                            animate={{ y: [0, 10, 0] }}
                            transition={{
                                duration: 1.5,
                                repeat: Infinity,
                                ease: 'easeInOut',
                            }}
                        />
                    </svg>
                </motion.div>
            </motion.div>
        </section>
    );
}
