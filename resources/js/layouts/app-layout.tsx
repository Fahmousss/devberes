import type { ReactNode } from 'react';
import CustomCursor from '@/components/custom-cursor';
import SmoothScrollProvider from '@/components/smooth-scroll-provider';
import Toast from '@/components/toast';

export default ({ children }: { children: ReactNode }) => (
    <SmoothScrollProvider>
        <div className="hidden lg:block">
            <CustomCursor />
        </div>
        <main className="cursor-none antialiased">{children}</main>
        <Toast />
    </SmoothScrollProvider>
);
