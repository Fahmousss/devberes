'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
    {
        name: 'Sarah Johnson',
        project: 'Machine Learning Thesis',
        text: 'ACADEMIA.CO helped me implement a complex neural network for my research. Their expertise in both coding and academic writing was invaluable.',
        rating: 5,
        span: 'md:col-span-2',
    },
    {
        name: 'Michael Chen',
        project: 'Database Systems Research',
        text: 'From data modeling to final documentation, they supported every step. Graduated with honors thanks to their guidance.',
        rating: 5,
        span: 'md:col-span-1',
    },
    {
        name: 'Emma Rodriguez',
        project: 'Web Application Thesis',
        text: 'Not only did they build my full-stack application, but they also taught me how it works. True mentors.',
        rating: 5,
        span: 'md:col-span-1',
    },
    {
        name: 'David Kim',
        project: 'Cybersecurity Analysis',
        text: 'Professional, timely, and incredibly knowledgeable. They made my final year stress-free.',
        rating: 5,
        span: 'md:col-span-2',
    },
];

export default function Testimonials() {
    return (
        <section id="testimonials" className="relative px-6 py-32">
            <div className="mx-auto max-w-7xl">
                {/* Section Title */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-serif mb-4 text-6xl text-white md:text-7xl lg:text-8xl">
                        Success Stories
                    </h2>
                    <p className="text-mono text-sm text-white/60">
                        Students who finished their thesis with us
                    </p>
                </motion.div>

                {/* Bento Grid */}
                <div className="grid gap-6 md:grid-cols-3">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{ scale: 1.02, y: -5 }}
                            className={`${testimonial.span} glass-card noise-overlay p-8`}
                            style={{ mixBlendMode: 'normal' }}
                        >
                            {/* Rating Stars */}
                            <div className="mb-4 flex gap-1">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star
                                        key={i}
                                        size={16}
                                        fill="white"
                                        stroke="white"
                                    />
                                ))}
                            </div>

                            {/* Testimonial Text */}
                            <p className="mb-6 text-base leading-relaxed text-white/80">
                                "{testimonial.text}"
                            </p>

                            {/* Student Info */}
                            <div className="border-t border-white/10 pt-4">
                                <p className="text-serif text-xl font-semibold text-white">
                                    {testimonial.name}
                                </p>
                                <p className="text-mono mt-1 text-xs text-white/50">
                                    {testimonial.project}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
