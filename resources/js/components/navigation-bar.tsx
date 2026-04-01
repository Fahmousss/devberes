import { Link, usePage } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Navbar() {
    const { name } = usePage<{ name: string }>().props;
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 100);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    const menuItems = [
        { href: '#services', label: 'Services' },
        { href: '#process', label: 'Process' },
        { href: '#testimonials', label: 'Testimonials' },
        { href: '#contact', label: 'Contact' },
    ];

    return (
        <>
            <motion.nav
                className="glass-nav fixed top-6 left-1/2 z-50 -translate-x-1/2 overflow-hidden"
                animate={{
                    width: isScrolled ? 'auto' : '180px',
                }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
                <motion.div
                    className="flex items-center gap-8 px-6 py-3"
                    layout
                >
                    {/* Logo - Always Visible */}
                    <motion.a
                        href="/"
                        className="text-serif text-xl whitespace-nowrap text-white"
                        layout
                    >
                        {name}
                    </motion.a>

                    {/* Desktop Navigation - Show on Scroll */}
                    <motion.div
                        className="hidden items-center gap-6 md:flex"
                        initial={{ opacity: 0, width: 0, overflow: 'hidden' }}
                        animate={{
                            opacity: isScrolled ? 1 : 0,
                            width: isScrolled ? 'auto' : 0,
                        }}
                        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    >
                        {menuItems.map((item) => (
                        <Link
                            viewTransition
                            preserveState
                            href={item.href}
                            className="text-mono text-xs whitespace-nowrap text-white/80 transition-colors hover:text-white"
                        >
                            {item.label}
                        </Link>
                        ))}
                    </motion.div>

                    {/* CTA Button - Show on Scroll */}
                    <motion.div
                        className="hidden md:block"
                        initial={{ opacity: 0, width: 0 }}
                        animate={{
                            opacity: isScrolled ? 1 : 0,
                            width: isScrolled ? 'auto' : 0,
                        }}
                        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <motion.a
                            href="/booking"
                            className="text-mono block rounded-full border border-white/20 bg-white/10 px-6 py-2 text-xs whitespace-nowrap text-white backdrop-blur-sm transition-all hover:bg-white/20"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Book Now
                        </motion.a>
                    </motion.div>

                    {/* Mobile Menu Toggle */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="z-[60] ml-auto text-white md:hidden"
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </motion.div>
            </motion.nav>

            {/* Full-Screen Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-40 bg-indigo-950/95 backdrop-blur-2xl md:hidden"
                    >
                        <div className="flex h-full flex-col items-center justify-center px-8">
                            {/* Menu Items */}
                            <nav className="mb-16 flex flex-col items-center gap-8">
                                {menuItems.map((item, index) => (
                                    <motion.a
                                        key={item.href}
                                        href={item.href}
                                        onClick={() => setIsOpen(false)}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{
                                            duration: 0.5,
                                            delay: 0.1 + index * 0.1,
                                            ease: [0.16, 1, 0.3, 1],
                                        }}
                                        className="text-serif text-6xl text-white transition-colors hover:text-white/70 md:text-7xl"
                                    >
                                        {item.label}
                                    </motion.a>
                                ))}
                            </nav>

                            {/* CTA Button */}
                            <motion.a
                                href="/booking"
                                onClick={() => setIsOpen(false)}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5, delay: 0.5 }}
                                className="glass-card text-mono px-12 py-4 text-base text-white transition-all hover:bg-white/10"
                            >
                                Book Now
                            </motion.a>

                            {/* Footer Info */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.5, delay: 0.6 }}
                                className="absolute bottom-12 text-center"
                            >
                                <p className="text-mono text-xs text-white/50">
                                    Premium IT Support & Academic Consultancy
                                </p>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
