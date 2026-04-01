import GlassTable from '@/components/glass-table';
import DashboardLayout from '@/layouts/dashboard-layout';
import { Head } from '@inertiajs/react';
import { Calendar, CheckCircle, Clock } from 'lucide-react';

interface ServiceType {
    name: string;
}

interface Topic {
    name: string;
    slug: string;
}

interface Booking {
    id: number;
    full_name: string;
    service_type: ServiceType;
    topic: Topic;
    custom_topic: string | null;
    total_price: number;
    created_at: string;
    status: string; // Assuming there might be a status field, or we just show 'Pending'/Active
}

interface Props {
    bookings: Booking[];
}

export default function Dashboard({ bookings }: Props) {
    const formatRupiah = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(amount);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    const columns = [
        {
            header: 'Service',
            accessor: (booking: Booking) => (
                <div>
                    <p className="font-medium text-white">{booking.service_type.name}</p>
                    <p className="text-xs text-white/50">{booking.topic.name}</p>
                </div>
            ),
        },
        {
            header: 'Topic Details',
            accessor: (booking: Booking) => (
                <span className="text-white/70">
                    {booking.topic.slug === 'additional' && booking.custom_topic
                        ? booking.custom_topic
                        : booking.topic.name}
                </span>
            ),
        },
        {
            header: 'Date',
            accessor: (booking: Booking) => (
                <div className="flex items-center gap-2 text-white/60">
                    <Calendar size={14} />
                    {formatDate(booking.created_at)}
                </div>
            ),
        },
        {
            header: 'Total',
            accessor: (booking: Booking) => (
                <span className="font-mono text-white">{formatRupiah(booking.total_price)}</span>
            ),
        },
        {
            header: 'Status',
            accessor: (booking: Booking) => (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-400">
                    <CheckCircle size={10} />
                    Active
                </span>
            ),
        },
    ];

    return (
        <DashboardLayout>
            <Head title="Dashboard" />

            <div className="mb-8">
                <h1 className="text-serif text-3xl font-bold text-white">
                    Overview
                </h1>
                <p className="text-mono mt-2 text-sm text-white/50">
                    Track your service requests and learning progress.
                </p>
            </div>

            {/* Stats Overview - Optional but nice */}
            <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div className="glass-card flex items-center gap-4 rounded-xl p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-500/20 text-indigo-400">
                        <Clock size={24} />
                    </div>
                    <div>
                        <p className="text-mono text-xs text-white/40 uppercase">
                            Active Bookings
                        </p>
                        <p className="text-serif text-2xl font-bold text-white">
                            {bookings.length}
                        </p>
                    </div>
                </div>
            </div>

            <div>
                <h2 className="text-serif mb-4 text-xl font-bold text-white">
                    Recent Bookings
                </h2>
                <GlassTable
                    columns={columns}
                    data={bookings}
                    emptyMessage="You haven't made any bookings yet."
                />
            </div>
        </DashboardLayout>
    );
}
