import GrandFooter from '@/components/grand-footer';
import Navbar from '@/components/navigation-bar';
import Hero from '@/components/parts/hero';
import HorizontalProcess from '@/components/parts/horizontal-process';
import Services from '@/components/parts/services';
import Testimonials from '@/components/parts/testimonials';
import AppLayout from '@/layouts/app-layout';

export default function Welcome() {
    return (
        <AppLayout>
            <Navbar />
            <Hero />
            <Services />
            <HorizontalProcess />
            <Testimonials />
            <GrandFooter />
        </AppLayout>
    );
}
