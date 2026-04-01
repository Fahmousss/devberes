import { Link } from '@inertiajs/react';
import type { PropsWithChildren } from 'react';

export default function AuthLayout({ children }: PropsWithChildren) {
    return (
        <div className="flex min-h-screen overflow-hidden font-sans text-white">

            {/* Left Side - Visuals/Branding (Hidden on mobile) */}
            <div className="relative hidden w-1/2 flex-col justify-between p-12 lg:flex">
                <div className="relative z-10">
                    <Link href="/" className="text-serif text-3xl font-bold tracking-tight">
                        DevBeres. Co
                    </Link>
                </div>

                <div className="relative z-10">
                    <h1 className="text-serif mb-4 text-5xl font-bold leading-tight">
                        Academic Excellence <br /> Simplified.
                    </h1>
                    <p className="text-mono text-lg text-white/60">
                        Join thousands of students achieving their goals with our expert guidance and resources.
                    </p>
                </div>

                <div className="text-mono text-xs text-white/30">
                    &copy; {new Date().getFullYear()} DevBeres. All rights reserved.
                </div>
            </div>

            {/* Right Side - Content */}
            <div className="relative flex w-full flex-col justify-center border-l border-white/5 bg-white/5 backdrop-blur-3xl lg:w-1/2">

                {/* Mobile Header */}
                <div className="absolute top-0 right-0 left-0 flex items-center justify-between p-6 lg:hidden">
                    <Link href="/" className="text-serif text-xl font-bold">
                        DevBeres. Co
                    </Link>
                </div>

                <div className="mx-auto w-full max-w-md px-6 py-12 lg:px-8">
                    {children}
                </div>
            </div>
        </div>
    );
}
