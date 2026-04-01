import { dashboard, home, logout } from '@/routes';
import { Link, usePage } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Home, LayoutDashboard, LogOut, Menu, User, X } from 'lucide-react';
import { PropsWithChildren, useState } from 'react';

export default function DashboardLayout({ children }: PropsWithChildren) {
    const { props, url } = usePage();
    const { auth } = props as any;
    const user = auth.user;

    const navItems = [
        { name: 'Dashboard', href: dashboard(), icon: LayoutDashboard },
        { name: 'Home', href: home(), icon: Home },
    ];

    const [isCollapsed, setIsCollapsed] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    return (
        <div className="relative flex min-h-screen font-sans text-white selection:bg-indigo-500/30">
            {/* Mobile Backdrop */}
            <AnimatePresence>
                {isMobileOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsMobileOpen(false)}
                        className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
                    />
                )}
            </AnimatePresence>

            {/* Floating Sidebar */}
            <motion.aside
                initial={false}
                animate={{
                    width: isCollapsed ? 80 : 256,
                }}
                className={`fixed inset-y-4 left-4 z-50 flex flex-col rounded-3xl border border-white/10 bg-white/5 shadow-2xl backdrop-blur-3xl transition-all duration-300 ${isMobileOpen ? 'translate-x-0' : '-translate-x-[300px] lg:translate-x-0'}`}
            >
                {/* Brand */}
                <div className={`flex h-20 items-center justify-between px-6 ${isCollapsed ? 'justify-center px-0' : ''}`}>
                    {!isCollapsed ? (
                        <span className="text-serif text-2xl font-bold tracking-tight">
                            DevBeres.
                        </span>
                    ) : (
                        <span className="text-serif text-2xl font-bold tracking-tight">
                            DB.
                        </span>
                    )}
                    <button
                        onClick={() => setIsCollapsed(!isCollapsed)}
                        className={`hidden rounded-full p-1 text-white/50 hover:bg-white/10 hover:text-white lg:block ${isCollapsed ? 'absolute right-[-12px] top-8 border border-white/10 backdrop-blur-3xl' : ''}`}
                    >
                        {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={20} />}
                    </button>
                    {/* Mobile Close */}
                    <button
                        onClick={() => setIsMobileOpen(false)}
                        className="block text-white/50 hover:text-white lg:hidden"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Nav */}
                <nav className="flex-1 space-y-2 px-3 py-6">
                    {navItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`group flex items-center gap-3 rounded-xl py-3 text-sm font-medium transition-all ${url === item.href.url
                                    ? 'bg-white/10 text-white shadow-[0_0_15px_rgba(255,255,255,0.1)] border border-white/10 backdrop-blur-md'
                                    : 'text-white/60 hover:bg-white/5 hover:text-white border border-transparent'
                                    } ${isCollapsed ? 'justify-center px-2' : 'px-4'}`}
                                title={isCollapsed ? item.name : undefined}
                            >
                                <Icon size={20} />
                                {!isCollapsed && <span>{item.name}</span>}
                            </Link>
                        );
                    })}
                </nav>

                {/* User Menu */}
                <div className="border-t border-white/5 p-3">
                    <div className="space-y-1">
                        <div className={`group flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-white/60 transition-all ${isCollapsed ? 'justify-center px-2' : 'px-4'}`}>
                            <User size={20} />
                            {!isCollapsed && (
                                <div className="overflow-hidden">
                                    <p className="truncate text-sm font-medium text-white">
                                        {user.name}
                                    </p>
                                    <p className="truncate text-xs text-white/40">
                                        {user.email}
                                    </p>
                                </div>
                            )}
                        </div>

                        <Link
                            href={logout()}
                            method="post"
                            as="button"
                            className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-red-400 transition-all hover:bg-white/5 hover:text-red-300 ${isCollapsed ? 'justify-center px-2' : 'px-4'}`}
                        >
                            <LogOut size={20} />
                            {!isCollapsed && <span>Log Out</span>}
                        </Link>
                    </div>
                </div>
            </motion.aside>

            {/* Main Content */}
            <main className={`flex-1 overflow-x-hidden p-4 transition-all duration-300 ${isCollapsed ? 'lg:ml-28' : 'lg:ml-72'}`}>
                {/* Mobile Header Trigger */}
                <div className="mb-4 lg:hidden">
                    <button
                        onClick={() => setIsMobileOpen(true)}
                        className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-bold text-white backdrop-blur-md"
                    >
                        <Menu size={18} />
                        Menu
                    </button>
                </div>

                <div className="mx-auto max-w-7xl lg:px-8 lg:py-8">
                    {children}
                </div>
            </main>
        </div>
    );
}
