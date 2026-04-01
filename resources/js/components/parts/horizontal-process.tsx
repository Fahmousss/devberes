import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const steps = [
    {
        number: '01',
        title: 'Consultation',
        description:
            'We analyze your thesis requirements, understand your academic goals, and create a customized support plan.',
    },
    {
        number: '02',
        title: 'Development',
        description:
            'Our team builds your technical solutions, implements research tools, and develops necessary software components.',
    },
    {
        number: '03',
        title: 'Writing',
        description:
            'Expert guidance in structuring your thesis, documenting methodology, and ensuring academic standards.',
    },
    {
        number: '04',
        title: 'Revision',
        description:
            'Comprehensive review process, quality assurance, and iterative improvements until perfection.',
    },
];

export default function HorizontalProcess() {
    const containerRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end start'],
    });

    const x = useTransform(scrollYProgress, [0, 1], ['0%', '-75%']);

    return (
        <section
            id="process"
            ref={containerRef}
            className="relative md:h-[400vh]"
        >
            {/* Desktop Horizontal Scroll */}
            <div className="sticky top-0 hidden h-screen overflow-hidden md:block">
                <div className="flex h-full items-center">
                    <motion.div style={{ x }} className="flex gap-8 px-6">
                        {steps.map((step, index) => (
                            <div
                                key={step.number}
                                className="glass-card noise-overlay flex min-w-[80vw] flex-col justify-center p-12 md:min-w-[70vw] md:p-16 lg:min-w-[60vw] lg:p-20"
                            >
                                {/* Massive Number */}
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    className="text-serif mb-8 text-[200px] leading-none font-black text-white/10 md:text-[250px] lg:text-[280px]"
                                >
                                    {step.number}
                                </motion.div>

                                {/* Title */}
                                <motion.h3
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.4 }}
                                    className="text-serif mb-6 text-5xl text-white md:text-6xl lg:text-7xl"
                                >
                                    {step.title}
                                </motion.h3>

                                {/* Description */}
                                <motion.p
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.6 }}
                                    className="text-mono max-w-2xl text-sm text-white/70 md:text-base"
                                >
                                    {step.description}
                                </motion.p>

                                {/* Step Indicator */}
                                <div className="mt-12 flex gap-2">
                                    {steps.map((_, i) => (
                                        <div
                                            key={i}
                                            className={`h-1 rounded-full transition-all ${
                                                i === index
                                                    ? 'w-12 bg-white'
                                                    : 'w-6 bg-white/30'
                                            }`}
                                        />
                                    ))}
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* Mobile Fallback - Vertical Stack */}
            <div className="flex flex-col gap-8 p-6 py-24 md:hidden">
                {steps.map((step) => (
                    <div
                        key={step.number}
                        className="glass-card noise-overlay p-8"
                    >
                        <div className="text-serif mb-4 text-[100px] leading-none font-black text-white/10">
                            {step.number}
                        </div>
                        <h3 className="text-serif mb-4 text-4xl text-white">
                            {step.title}
                        </h3>
                        <p className="text-mono text-sm text-white/70">
                            {step.description}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}
