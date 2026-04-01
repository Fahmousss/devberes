import { Link, router } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import { useForm } from 'laravel-precognition-react';
import {
    ArrowLeft,
    ArrowRight,
    Check,
    Info,
    ShoppingCart,
    Trash2,
} from 'lucide-react';
import React, { useState } from 'react';
import { home, login } from '@/routes';
import { store } from '@/routes/booking';
import CustomCursor from '@/components/custom-cursor';
import Toast, { toast } from '@/components/toast';

// Types for Database Data
interface ServiceType {
    id: number;
    slug: string;
    name: string;
    price: number;
    description: string;
}

interface Topic {
    id: number;
    slug: string;
    name: string;
    price: number;
    description: string;
}

interface Extra {
    id: number;
    slug: string;
    name: string;
    price: number;
    description: string;
    allowed_topics: string[] | null;
}

interface Props {
    serviceTypes: ServiceType[];
    topics: Topic[];
    extras: Extra[];
}

export default function BookingPage({
    serviceTypes,
    topics,
    extras,
    auth,
}: Props & { auth: { user: any } }) {
    const [step, setStep] = useState(1);

    const form = useForm('post', store().url, {
        service_type_id: null as number | null,
        topic_id: null as number | null,
        custom_topic: '',
        extras: [] as string[],
        full_name: '',
        email: '',
        phone: '',
        university: '',
        major: '',
        notes: '',
        total_price: 0,
    });

    // Derived Data
    const selectedType = serviceTypes.find((t) => t.id === form.data.service_type_id);
    const selectedTopic = topics.find((t) => t.id === form.data.topic_id);
    const selectedExtras = extras.filter((e) =>
        form.data.extras.includes(e.slug),
    );

    // Price Calculation
    React.useEffect(() => {
        let total = 0;
        if (selectedType) total += selectedType.price;
        if (selectedTopic) total += selectedTopic.price;
        selectedExtras.forEach((e) => (total += e.price));

        if (form.data.total_price !== total) {
            form.setData('total_price', total);
        }
    }, [form.data.service_type_id, form.data.topic_id, form.data.extras]);

    const totalPrice = form.data.total_price;

    const formatRupiah = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(amount);
    };

    const toggleExtra = (slug: string, allowedTopics: string[] | null) => {
        // Check if allowed
        if (
            allowedTopics &&
            selectedTopic &&
            !allowedTopics.includes(selectedTopic.slug)
        )
            return;

        const newExtras = form.data.extras.includes(slug)
            ? form.data.extras.filter((x) => x !== slug)
            : [...form.data.extras, slug];

        form.setData('extras', newExtras);
    };

    const handleNext = () => {
        if (step === 1 && form.data.service_type_id && form.data.topic_id) {
            if (selectedTopic?.slug === 'additional' && !form.data.custom_topic.trim()) {
                toast.error('Please specify your topic');
                return;
            }
            setStep(2);
            window.scrollTo(0, 0);
        }
    };

    const handleBack = () => {
        if (step === 2) {
            setStep(1);
        } else {
            router.visit(home());
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        form.submit();
    };

    const isExtraDisabled = (extra: Extra) => {
        if (!extra.allowed_topics) return false;
        return (
            !selectedTopic || !extra.allowed_topics.includes(selectedTopic.slug)
        );
    };

    return (
        <>
            <div className="hidden lg:block">
                <CustomCursor />
            </div>
            <Toast />
            <div className="relative flex min-h-screen sm:cursor-none items-center justify-center overflow-hidden p-4 md:p-6 lg:p-8">
                <form onSubmit={handleSubmit} className="w-full">
                    {/* Background Ambience */}
                    <div className="pointer-events-none absolute inset-0 overflow-hidden">
                        <div className="absolute top-[-20%] left-[-10%] h-[50%] w-[50%] rounded-full bg-indigo-500/20 blur-[120px]" />
                        <div className="absolute right-[-10%] bottom-[-20%] h-[50%] w-[50%] rounded-full bg-indigo-600/20 blur-[120px]" />
                    </div>

                    {/* Navigation Bar */}
                    <div className="pointer-events-none fixed top-0 right-0 left-0 z-40 flex items-center justify-between p-4 font-mono md:p-6">
                        <motion.button
                            type="button"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            onClick={handleBack}
                            className="glass-nav text-mono pointer-events-auto flex items-center gap-2 rounded-full px-4 py-2 text-sm text-white transition-all hover:bg-white/10"
                        >
                            <ArrowLeft size={16} />
                            <span className="hidden md:inline">Back</span>
                        </motion.button>

                        {/* Steps Indicator */}
                        <div className="glass-nav pointer-events-auto flex items-center gap-4 rounded-full px-6 py-2">
                            <div
                                className={`flex items-center gap-2 ${step >= 1 ? 'opacity-100' : 'opacity-50'}`}
                            >
                                <span
                                    className={`flex h-6 w-6 items-center justify-center rounded-full border text-[10px] ${step >= 1 ? 'border-white bg-white text-indigo-950' : 'border-white text-white'}`}
                                >
                                    1
                                </span>
                                <span className="hidden text-xs tracking-wider text-white uppercase sm:inline">
                                    Menu
                                </span>
                            </div>
                            <div className="h-px w-8 bg-white/20" />
                            <div
                                className={`flex items-center gap-2 ${step >= 2 ? 'opacity-100' : 'opacity-50'}`}
                            >
                                <span
                                    className={`flex h-6 w-6 items-center justify-center rounded-full border text-[10px] ${step >= 2 ? 'border-white bg-white text-indigo-950' : 'border-white text-white'}`}
                                >
                                    2
                                </span>
                                <span className="hidden text-xs tracking-wider text-white uppercase sm:inline">
                                    Finish
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Main Container */}
                    <div className="relative z-10 mx-auto w-full max-w-7xl pt-20">
                        <AnimatePresence mode="wait">
                            {step === 1 && (
                                <motion.div
                                    key="step1"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="grid h-[calc(100vh-140px)] grid-cols-1 items-start gap-6 lg:grid-cols-12"
                                >
                                    {/* Left Column: Menu Selection (Scrollable) */}
                                    <div className="scrollbar-hide h-full overflow-y-scroll pr-2 pb-32 lg:col-span-9 lg:pb-0">
                                        <div className="space-y-8">
                                            {/* Header */}
                                            <div>
                                                <h1 className="text-serif mb-2 text-4xl font-bold text-white md:text-5xl">
                                                    Select Services
                                                </h1>
                                                <p className="text-mono text-sm text-white/50">
                                                    Build your perfect academic
                                                    support package.
                                                </p>
                                            </div>

                                            {/* 1. Service Type */}
                                            <section>
                                                <div className="mb-4 flex items-center gap-3">
                                                    <span className="text-mono rounded bg-white/10 px-2 py-0.5 text-xs text-white">
                                                        01
                                                    </span>
                                                    <h2 className="text-serif text-2xl text-white">
                                                        Service Type
                                                    </h2>
                                                </div>
                                                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                                                    {serviceTypes.map((type) => (
                                                        <label
                                                            key={type.id}
                                                            className={`group relative cursor-pointer rounded-2xl border p-5 text-left transition-all duration-300 ${form.data.service_type_id ===
                                                                type.id
                                                                ? 'border-white/50 bg-white/10 shadow-[0_0_30px_rgba(255,255,255,0.1)]'
                                                                : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10'
                                                                }`}
                                                        >
                                                            <input
                                                                type="radio"
                                                                name="service_type"
                                                                value={type.id}
                                                                checked={
                                                                    form.data.service_type_id ===
                                                                    type.id
                                                                }
                                                                onChange={() =>
                                                                    form.setData('service_type_id', type.id)
                                                                }
                                                                className="sr-only"
                                                            />
                                                            <div className="mb-2 flex items-start justify-between">
                                                                <h3 className="text-serif text-lg font-medium text-white">
                                                                    {type.name}
                                                                </h3>
                                                                {form.data.service_type_id ===
                                                                    type.id && (
                                                                        <Check
                                                                            size={18}
                                                                            className="text-white"
                                                                        />
                                                                    )}
                                                            </div>
                                                            <p className="text-mono mb-4 h-8 text-xs text-white/50">
                                                                {type.description}
                                                            </p>
                                                            <div className="text-mono text-sm text-white/90">
                                                                {formatRupiah(
                                                                    type.price,
                                                                )}
                                                            </div>
                                                        </label>
                                                    ))}
                                                </div>
                                            </section>

                                            {/* 2. Topic */}
                                            <section>
                                                <div className="mb-4 flex items-center gap-3">
                                                    <span className="text-mono rounded bg-white/10 px-2 py-0.5 text-xs text-white">
                                                        02
                                                    </span>
                                                    <h2 className="text-serif text-2xl text-white">
                                                        Topic / Domain
                                                    </h2>
                                                </div>
                                                <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
                                                    {topics.map((topic) => (
                                                        <label
                                                            key={topic.id}
                                                            className={`cursor-pointer rounded-2xl border p-4 text-left transition-all duration-300 ${form.data.topic_id ===
                                                                topic.id
                                                                ? 'border-white/50 bg-white/10 shadow-[0_0_30px_rgba(255,255,255,0.1)]'
                                                                : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10'
                                                                }`}
                                                        >
                                                            <input
                                                                type="radio"
                                                                name="topic"
                                                                value={topic.id}
                                                                checked={
                                                                    form.data.topic_id ===
                                                                    topic.id
                                                                }
                                                                onChange={() => {
                                                                    form.setData('topic_id', topic.id);
                                                                    if (
                                                                        topic.slug !==
                                                                        'additional'
                                                                    )
                                                                        form.setData('custom_topic', '');

                                                                    // Reset incompatible extras
                                                                    const newExtras = form.data.extras.filter(
                                                                        (
                                                                            slug,
                                                                        ) => {
                                                                            const extra =
                                                                                extras.find(
                                                                                    (
                                                                                        e,
                                                                                    ) =>
                                                                                        e.slug ===
                                                                                        slug,
                                                                                );
                                                                            if (
                                                                                !extra?.allowed_topics
                                                                            )
                                                                                return true;
                                                                            return extra.allowed_topics.includes(
                                                                                topic.slug,
                                                                            );
                                                                        },
                                                                    );
                                                                    form.setData('extras', newExtras);
                                                                }}
                                                                className="sr-only"
                                                            />
                                                            <div className="mb-1 flex items-start justify-between">
                                                                <h3 className="text-serif text-base font-medium text-white">
                                                                    {topic.name}
                                                                </h3>
                                                                {form.data.topic_id ===
                                                                    topic.id && (
                                                                        <Check
                                                                            size={16}
                                                                            className="text-white"
                                                                        />
                                                                    )}
                                                            </div>
                                                            <div className="text-mono mb-2 text-[10px] text-white/50">
                                                                {topic.description}
                                                            </div>
                                                            <div className="text-mono text-xs text-white/90">
                                                                {topic.price === 0
                                                                    ? 'Free'
                                                                    : `+ ${formatRupiah(topic.price)}`}
                                                            </div>
                                                        </label>
                                                    ))}
                                                </div>

                                                {/* Custom Topic Input */}
                                                <AnimatePresence>
                                                    {selectedTopic?.slug ===
                                                        'additional' && (
                                                            <motion.div
                                                                initial={{
                                                                    opacity: 0,
                                                                    height: 0,
                                                                }}
                                                                animate={{
                                                                    opacity: 1,
                                                                    height: 'auto',
                                                                }}
                                                                exit={{
                                                                    opacity: 0,
                                                                    height: 0,
                                                                }}
                                                                className="overflow-hidden"
                                                            >
                                                                <div className="glass-card flex items-center gap-4 rounded-xl p-4">
                                                                    <Info
                                                                        size={20}
                                                                        className="text-white/40"
                                                                    />
                                                                    <input
                                                                        type="text"
                                                                        value={
                                                                            form.data.custom_topic
                                                                        }
                                                                        onChange={(e) =>
                                                                            form.setData('custom_topic', e.target.value)
                                                                        }
                                                                        onBlur={() => form.validate('custom_topic')}
                                                                        placeholder="Please specify your topic (e.g., Data Mining, Game Dev)..."
                                                                        className={`text-serif flex-1 border-b bg-transparent py-2 text-base text-white transition-all placeholder:text-white/20 focus:border-white focus:outline-none ${form.errors.custom_topic ? 'border-red-500/50' : 'border-white/20'}`}
                                                                        autoFocus
                                                                    />
                                                                </div>
                                                                <AnimatePresence>
                                                                    {form.errors.custom_topic && (
                                                                        <motion.div
                                                                            initial={{
                                                                                opacity: 0,
                                                                                y: -10,
                                                                            }}
                                                                            animate={{
                                                                                opacity: 1,
                                                                                y: 0,
                                                                            }}
                                                                            className="mt-2 flex items-center gap-2 rounded-lg border border-red-500/20 bg-red-500/10 p-2 backdrop-blur-md"
                                                                        >
                                                                            <Info
                                                                                size={12}
                                                                                className="text-red-400"
                                                                            />
                                                                            <p className="text-[10px] text-red-400">
                                                                                {form.errors.custom_topic}
                                                                            </p>
                                                                        </motion.div>
                                                                    )}
                                                                </AnimatePresence>
                                                            </motion.div>
                                                        )}
                                                </AnimatePresence>
                                            </section>

                                            {/* 3. Extras */}
                                            <section>
                                                <div className="mb-4 flex items-center gap-3">
                                                    <span className="text-mono rounded bg-white/10 px-2 py-0.5 text-xs text-white">
                                                        03
                                                    </span>
                                                    <h2 className="text-serif text-2xl text-white">
                                                        Extras
                                                    </h2>
                                                </div>
                                                <div className="space-y-3">
                                                    {extras.map((extra) => {
                                                        const disabled =
                                                            isExtraDisabled(extra);
                                                        const isSelected =
                                                            form.data.extras.includes(
                                                                extra.slug,
                                                            );
                                                        return (
                                                            <label
                                                                key={extra.id}
                                                                className={`flex w-full items-center justify-between rounded-xl border p-4 transition-all duration-300 ${disabled
                                                                    ? 'cursor-not-allowed border-white/5 bg-black/20 opacity-30'
                                                                    : isSelected
                                                                        ? 'border-white/50 bg-white/10'
                                                                        : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10 cursor-pointer'
                                                                    }`}
                                                            >
                                                                <input
                                                                    type="checkbox"
                                                                    name="extras[]"
                                                                    value={extra.slug}
                                                                    checked={isSelected}
                                                                    disabled={disabled}
                                                                    onChange={() =>
                                                                        toggleExtra(
                                                                            extra.slug,
                                                                            extra.allowed_topics,
                                                                        )
                                                                    }
                                                                    className="sr-only"
                                                                />
                                                                <div className="flex items-center gap-4">
                                                                    <div
                                                                        className={`flex h-5 w-5 items-center justify-center rounded border transition-colors ${isSelected ? 'border-white bg-white' : 'border-white/30'}`}
                                                                    >
                                                                        {isSelected && (
                                                                            <Check
                                                                                size={
                                                                                    14
                                                                                }
                                                                                className="text-indigo-950"
                                                                            />
                                                                        )}
                                                                    </div>
                                                                    <div className="text-left">
                                                                        <h4 className="text-serif text-white">
                                                                            {
                                                                                extra.name
                                                                            }
                                                                        </h4>
                                                                        <p className="text-mono text-xs text-white/40">
                                                                            {
                                                                                extra.description
                                                                            }
                                                                        </p>
                                                                        {disabled &&
                                                                            extra.allowed_topics && (
                                                                                <p className="text-mono mt-1 text-[10px] text-red-300">
                                                                                    Requires{' '}
                                                                                    {extra.allowed_topics
                                                                                        .map(
                                                                                            (
                                                                                                s,
                                                                                            ) =>
                                                                                                s ===
                                                                                                    'webdev'
                                                                                                    ? 'Web'
                                                                                                    : 'Android',
                                                                                        )
                                                                                        .join(
                                                                                            ' or ',
                                                                                        )}{' '}
                                                                                    topic
                                                                                </p>
                                                                            )}
                                                                    </div>
                                                                </div>
                                                                <div className="text-mono text-sm text-white">
                                                                    +{' '}
                                                                    {formatRupiah(
                                                                        extra.price,
                                                                    )}
                                                                </div>
                                                            </label>
                                                        );
                                                    })}
                                                </div>
                                            </section>
                                        </div>
                                    </div>

                                    {/* Right Column: Order Summary (Desktop Sticky - HIDDEN ON MOBILE) */}
                                    <div className="relative hidden h-full lg:col-span-3 lg:block">
                                        <div className="sticky top-0 flex h-auto max-h-[calc(100vh-140px)] flex-col rounded-3xl border border-white/10 bg-indigo-950/50 p-6 shadow-2xl backdrop-blur-xl md:p-8 lg:h-full">
                                            <h3 className="text-serif mb-6 flex items-center gap-2 text-xl text-white">
                                                <ShoppingCart size={20} />
                                                Order Summary
                                            </h3>

                                            <div className="scrollbar-thin scrollbar-thumb-white/20 mb-6 flex-1 space-y-4 overflow-y-auto pr-2">
                                                {/* Selected Type */}
                                                {selectedType ? (
                                                    <div className="group flex items-start justify-between">
                                                        <div>
                                                            <p className="text-mono mb-1 text-[10px] text-white/40 uppercase">
                                                                Service Type
                                                            </p>
                                                            <p className="text-serif text-base text-white">
                                                                {selectedType.name}
                                                            </p>
                                                        </div>
                                                        <div className="text-right">
                                                            <button
                                                                onClick={() =>
                                                                    form.setData('service_type_id', null)
                                                                }
                                                                className="mb-1 text-white/20 transition-colors hover:text-red-400"
                                                            >
                                                                <Trash2 size={12} />
                                                            </button>
                                                            <p className="text-mono text-xs text-white">
                                                                {formatRupiah(
                                                                    selectedType.price,
                                                                )}
                                                            </p>
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <div className="rounded-xl border border-dashed border-white/10 py-4 text-center">
                                                        <p className="text-mono text-xs text-white/30">
                                                            Select a service type
                                                        </p>
                                                    </div>
                                                )}

                                                {/* Selected Topic */}
                                                {selectedTopic && (
                                                    <>
                                                        <div className="h-px bg-white/10" />
                                                        <div className="group flex items-start justify-between">
                                                            <div>
                                                                <p className="text-mono mb-1 text-[10px] text-white/40 uppercase">
                                                                    Topic
                                                                </p>
                                                                <p className="text-serif text-base text-white">
                                                                    {selectedTopic.slug ===
                                                                        'additional' &&
                                                                        form.data.custom_topic
                                                                        ? form.data.custom_topic
                                                                        : selectedTopic.name}
                                                                </p>
                                                            </div>
                                                            <div className="text-right">
                                                                <button
                                                                    onClick={() =>
                                                                        form.setData('topic_id', null)
                                                                    }
                                                                    className="mb-1 text-white/20 transition-colors hover:text-red-400"
                                                                >
                                                                    <Trash2
                                                                        size={12}
                                                                    />
                                                                </button>
                                                                <p className="text-mono text-xs text-white">
                                                                    {selectedTopic.price >
                                                                        0
                                                                        ? `+ ${formatRupiah(selectedTopic.price)}`
                                                                        : 'Included'}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </>
                                                )}

                                                {/* Selected Extras */}
                                                {selectedExtras.length > 0 && (
                                                    <>
                                                        <div className="h-px bg-white/10" />
                                                        <div className="space-y-3">
                                                            <p className="text-mono text-[10px] text-white/40 uppercase">
                                                                Extras
                                                            </p>
                                                            {selectedExtras.map(
                                                                (extra) => (
                                                                    <div
                                                                        key={
                                                                            extra.slug
                                                                        }
                                                                        className="group flex items-center justify-between"
                                                                    >
                                                                        <span className="text-serif text-xs text-white">
                                                                            {
                                                                                extra.name
                                                                            }
                                                                        </span>
                                                                        <div className="flex items-center gap-3">
                                                                            <span className="text-mono text-[10px] text-white/80">
                                                                                +{' '}
                                                                                {formatRupiah(
                                                                                    extra.price,
                                                                                )}
                                                                            </span>
                                                                            <button
                                                                                onClick={() =>
                                                                                    toggleExtra(
                                                                                        extra.slug,
                                                                                        extra.allowed_topics,
                                                                                    )
                                                                                }
                                                                                className="text-white/20 transition-colors hover:text-red-400"
                                                                            >
                                                                                <Trash2
                                                                                    size={
                                                                                        12
                                                                                    }
                                                                                />
                                                                            </button>
                                                                        </div>
                                                                    </div>
                                                                ),
                                                            )}
                                                        </div>
                                                    </>
                                                )}
                                            </div>

                                            {/* Total & Action */}
                                            <div className="mt-auto border-t border-white/10 pt-6">
                                                <div className="mb-6 flex items-end justify-between">
                                                    <span className="text-mono text-xs text-white/60">
                                                        Total Estimated
                                                    </span>
                                                    <span className="text-serif text-2xl font-bold text-white">
                                                        {formatRupiah(totalPrice)}
                                                    </span>
                                                </div>

                                                {auth.user ? (
                                                    <button
                                                        type="button"
                                                        onClick={handleNext}
                                                        disabled={
                                                            !selectedType ||
                                                            !selectedTopic
                                                        }
                                                        className={`text-mono flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-bold transition-all ${selectedType &&
                                                            selectedTopic
                                                            ? 'bg-white text-indigo-950 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:bg-white/90'
                                                            : 'cursor-not-allowed bg-white/10 text-white/30'
                                                            }`}
                                                    >
                                                        Continue
                                                        <ArrowRight size={16} />
                                                    </button>
                                                ) : (
                                                    <Link
                                                        href={login()}
                                                        className="glass-button text-mono flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-bold text-white transition-all hover:bg-white/20"
                                                    >
                                                        <div className="flex h-4 w-4 items-center justify-center rounded-full border border-white/50">
                                                            <div className="h-2 w-2 rounded-full bg-white" />
                                                        </div>
                                                        Login to Continue
                                                    </Link>
                                                )}
                                                {(!selectedType ||
                                                    !selectedTopic) && (
                                                        <p className="text-mono mt-3 text-center text-[10px] text-white/30">
                                                            Please select Type and Topic
                                                            to continue
                                                        </p>
                                                    )}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Mobile Floating Summary Bar (Bottom Fixed) */}
                                    <AnimatePresence>
                                        {(selectedType || selectedTopic) && (
                                            <motion.div
                                                initial={{ y: 100, opacity: 0 }}
                                                animate={{ y: 0, opacity: 1 }}
                                                exit={{ y: 100, opacity: 0 }}
                                                className="fixed right-0 bottom-0 left-0 z-50 p-4 lg:hidden"
                                            >
                                                <div className="glass-card-strong flex items-center justify-between rounded-2xl border border-white/10 bg-indigo-950/90 p-4 shadow-[0_-10px_40px_rgba(0,0,0,0.5)] backdrop-blur-xl">
                                                    <div>
                                                        <p className="text-mono mb-0.5 text-[10px] text-white/50 uppercase">
                                                            Total Estimated
                                                        </p>
                                                        <p className="text-serif text-xl font-bold text-white">
                                                            {formatRupiah(
                                                                totalPrice,
                                                            )}
                                                        </p>
                                                    </div>
                                                    <button
                                                        type="button"
                                                        onClick={handleNext}
                                                        disabled={
                                                            !selectedType ||
                                                            !selectedTopic
                                                        }
                                                        className={`text-mono flex items-center gap-2 rounded-xl px-6 py-2.5 text-xs font-bold transition-all ${selectedType &&
                                                            selectedTopic
                                                            ? 'bg-white text-indigo-950 hover:bg-white/90'
                                                            : 'cursor-not-allowed bg-white/10 text-white/30'
                                                            }`}
                                                    >
                                                        Next{' '}
                                                        <ArrowRight size={14} />
                                                    </button>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            )}

                            {step === 2 && (
                                <motion.div
                                    key="step2"
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 1.05 }}
                                    className="mx-auto max-w-4xl"
                                >
                                    <div className="mb-10 text-center">
                                        <h1 className="text-serif mb-2 text-4xl font-bold text-white">
                                            Detailed Information
                                        </h1>
                                        <p className="text-mono text-sm text-white/60">
                                            Please fill deeply for better
                                            understanding.
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                                        {/* Form */}
                                        <div className="space-y-6 md:col-span-2">
                                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                                <div className="glass-card rounded-xl p-4">
                                                    <label className="text-mono mb-2 block text-[10px] tracking-wider text-white/40 uppercase">
                                                        Full Name
                                                    </label>
                                                    <input
                                                        type="text"
                                                        required
                                                        value={form.data.full_name}
                                                        onChange={(e) =>
                                                            form.setData('full_name', e.target.value)
                                                        }
                                                        onBlur={() => form.validate('full_name')}
                                                        className={`text-serif w-full border-b bg-transparent py-2 text-xl text-white transition-all placeholder:text-white/10 focus:border-white focus:outline-none ${form.errors.full_name ? 'border-red-500/50' : 'border-white/20'}`}
                                                        placeholder="John Doe"
                                                    />
                                                    <AnimatePresence>
                                                        {form.errors.full_name && (
                                                            <motion.div
                                                                initial={{
                                                                    opacity: 0,
                                                                    y: -10,
                                                                }}
                                                                animate={{
                                                                    opacity: 1,
                                                                    y: 0,
                                                                }}
                                                                className="mt-2 flex items-center gap-2 rounded-lg border border-red-500/20 bg-red-500/10 p-2 backdrop-blur-md"
                                                            >
                                                                <Info
                                                                    size={12}
                                                                    className="text-red-400"
                                                                />
                                                                <p className="text-[10px] text-red-400">
                                                                    {form.errors.full_name}
                                                                </p>
                                                            </motion.div>
                                                        )}
                                                    </AnimatePresence>
                                                </div>
                                                <div className="glass-card rounded-xl p-4">
                                                    <label className="text-mono mb-2 block text-[10px] tracking-wider text-white/40 uppercase">
                                                        Phone (WhatsApp)
                                                    </label>
                                                    <input
                                                        type="tel"
                                                        required
                                                        value={form.data.phone}
                                                        onChange={(e) =>
                                                            form.setData('phone', e.target.value)
                                                        }
                                                        onBlur={() => form.validate('phone')}
                                                        className={`text-serif w-full border-b bg-transparent py-2 text-xl text-white transition-all placeholder:text-white/10 focus:border-white focus:outline-none ${form.errors.phone ? 'border-red-500/50' : 'border-white/20'}`}
                                                        placeholder="+62..."
                                                    />
                                                    <AnimatePresence>
                                                        {form.errors.phone && (
                                                            <motion.div
                                                                initial={{
                                                                    opacity: 0,
                                                                    y: -10,
                                                                }}
                                                                animate={{
                                                                    opacity: 1,
                                                                    y: 0,
                                                                }}
                                                                className="mt-2 flex items-center gap-2 rounded-lg border border-red-500/20 bg-red-500/10 p-2 backdrop-blur-md"
                                                            >
                                                                <Info
                                                                    size={12}
                                                                    className="text-red-400"
                                                                />
                                                                <p className="text-[10px] text-red-400">
                                                                    {form.errors.phone}
                                                                </p>
                                                            </motion.div>
                                                        )}
                                                    </AnimatePresence>
                                                </div>
                                            </div>

                                            <div className="glass-card rounded-xl p-4">
                                                <label className="text-mono mb-2 block text-[10px] tracking-wider text-white/40 uppercase">
                                                    Email Address
                                                </label>
                                                <input
                                                    type="email"
                                                    required
                                                    value={form.data.email}
                                                    onChange={(e) =>
                                                        form.setData('email', e.target.value)
                                                    }
                                                    onBlur={() => form.validate('email')}
                                                    className={`text-serif w-full border-b bg-transparent py-2 text-xl text-white transition-all placeholder:text-white/10 focus:border-white focus:outline-none ${form.errors.email ? 'border-red-500/50' : 'border-white/20'}`}
                                                    placeholder="john@university.ac.id"
                                                />
                                                <AnimatePresence>
                                                    {form.errors.email && (
                                                        <motion.div
                                                            initial={{
                                                                opacity: 0,
                                                                y: -10,
                                                            }}
                                                            animate={{
                                                                opacity: 1,
                                                                y: 0,
                                                            }}
                                                            className="mt-2 flex items-center gap-2 rounded-lg border border-red-500/20 bg-red-500/10 p-2 backdrop-blur-md"
                                                        >
                                                            <Info
                                                                size={12}
                                                                className="text-red-400"
                                                            />
                                                            <p className="text-[10px] text-red-400">
                                                                {form.errors.email}
                                                            </p>
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
                                            </div>

                                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                                <div className="glass-card rounded-xl p-4">
                                                    <label className="text-mono mb-2 block text-[10px] tracking-wider text-white/40 uppercase">
                                                        University
                                                    </label>
                                                    <input
                                                        type="text"
                                                        required
                                                        value={form.data.university}
                                                        onChange={(e) =>
                                                            form.setData('university', e.target.value)
                                                        }
                                                        onBlur={() => form.validate('university')}
                                                        className={`text-serif w-full border-b bg-transparent py-2 text-xl text-white transition-all placeholder:text-white/10 focus:border-white focus:outline-none ${form.errors.university ? 'border-red-500/50' : 'border-white/20'}`}
                                                        placeholder="University Name"
                                                    />
                                                    <AnimatePresence>
                                                        {form.errors.university && (
                                                            <motion.div
                                                                initial={{
                                                                    opacity: 0,
                                                                    y: -10,
                                                                }}
                                                                animate={{
                                                                    opacity: 1,
                                                                    y: 0,
                                                                }}
                                                                className="mt-2 flex items-center gap-2 rounded-lg border border-red-500/20 bg-red-500/10 p-2 backdrop-blur-md"
                                                            >
                                                                <Info
                                                                    size={12}
                                                                    className="text-red-400"
                                                                />
                                                                <p className="text-[10px] text-red-400">
                                                                    {form.errors.university}
                                                                </p>
                                                            </motion.div>
                                                        )}
                                                    </AnimatePresence>
                                                </div>
                                                <div className="glass-card rounded-xl p-4">
                                                    <label className="text-mono mb-2 block text-[10px] tracking-wider text-white/40 uppercase">
                                                        Major
                                                    </label>
                                                    <input
                                                        type="text"
                                                        required
                                                        value={form.data.major}
                                                        onChange={(e) =>
                                                            form.setData('major', e.target.value)
                                                        }
                                                        onBlur={() => form.validate('major')}
                                                        className={`text-serif w-full border-b bg-transparent py-2 text-xl text-white transition-all placeholder:text-white/10 focus:border-white focus:outline-none ${form.errors.major ? 'border-red-500/50' : 'border-white/20'}`}
                                                        placeholder="Informatics"
                                                    />
                                                    <AnimatePresence>
                                                        {form.errors.major && (
                                                            <motion.div
                                                                initial={{
                                                                    opacity: 0,
                                                                    y: -10,
                                                                }}
                                                                animate={{
                                                                    opacity: 1,
                                                                    y: 0,
                                                                }}
                                                                className="mt-2 flex items-center gap-2 rounded-lg border border-red-500/20 bg-red-500/10 p-2 backdrop-blur-md"
                                                            >
                                                                <Info
                                                                    size={12}
                                                                    className="text-red-400"
                                                                />
                                                                <p className="text-[10px] text-red-400">
                                                                    {form.errors.major}
                                                                </p>
                                                            </motion.div>
                                                        )}
                                                    </AnimatePresence>
                                                </div>
                                            </div>

                                            <div className="glass-card rounded-xl p-4">
                                                <label className="text-mono mb-2 block text-[10px] tracking-wider text-white/40 uppercase">
                                                    Additional Notes
                                                </label>
                                                <textarea
                                                    rows={4}
                                                    value={form.data.notes}
                                                    onChange={(e) =>
                                                        form.setData('notes', e.target.value)
                                                    }
                                                    onBlur={() => form.validate('notes')}
                                                    className={`text-serif w-full resize-none border-b bg-transparent py-2 text-base text-white transition-all placeholder:text-white/10 focus:border-white focus:outline-none ${form.errors.notes ? 'border-red-500/50' : 'border-white/20'}`}
                                                    placeholder="Tell us more about your requirements..."
                                                />
                                                <AnimatePresence>
                                                    {form.errors.notes && (
                                                        <motion.div
                                                            initial={{
                                                                opacity: 0,
                                                                y: -10,
                                                            }}
                                                            animate={{
                                                                opacity: 1,
                                                                y: 0,
                                                            }}
                                                            className="mt-2 flex items-center gap-2 rounded-lg border border-red-500/20 bg-red-500/10 p-2 backdrop-blur-md"
                                                        >
                                                            <Info
                                                                size={12}
                                                                className="text-red-400"
                                                            />
                                                            <p className="text-[10px] text-red-400">
                                                                {form.errors.notes}
                                                            </p>
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
                                            </div>
                                            {/* Validation Errors for Menu selection in step 2 if any */}
                                            <AnimatePresence>
                                                {(form.errors.service_type_id ||
                                                    form.errors.topic_id ||
                                                    form.errors.extras) && (
                                                        <motion.div
                                                            initial={{
                                                                opacity: 0,
                                                                y: 10,
                                                            }}
                                                            animate={{
                                                                opacity: 1,
                                                                y: 0,
                                                            }}
                                                            className="space-y-2 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-center backdrop-blur-md"
                                                        >
                                                            {form.errors.service_type_id && (
                                                                <p className="text-sm text-red-400">
                                                                    {
                                                                        form.errors.service_type_id
                                                                    }
                                                                </p>
                                                            )}
                                                            {form.errors.topic_id && (
                                                                <p className="text-sm text-red-400">
                                                                    {form.errors.topic_id}
                                                                </p>
                                                            )}
                                                            {form.errors.extras && (
                                                                <p className="text-sm text-red-400">
                                                                    {form.errors.extras}
                                                                </p>
                                                            )}
                                                        </motion.div>
                                                    )}
                                            </AnimatePresence>
                                        </div>

                                        {/* Final Review Card */}
                                        <div className="md:col-span-1">
                                            <div className="glass-card sticky top-24 rounded-2xl p-6">
                                                <h3 className="text-serif mb-6 text-xl text-white">
                                                    Booking Summary
                                                </h3>

                                                <div className="mb-6 space-y-4">
                                                    <div>
                                                        <p className="text-mono text-[10px] text-white/40 uppercase">
                                                            Service
                                                        </p>
                                                        <p className="text-serif text-base text-white">
                                                            {selectedType?.name}
                                                        </p>
                                                    </div>
                                                    <div>
                                                        <p className="text-mono text-[10px] text-white/40 uppercase">
                                                            Topic
                                                        </p>
                                                        <p className="text-serif text-base text-white">
                                                            {selectedTopic?.slug ===
                                                                'additional' &&
                                                                form.data.custom_topic
                                                                ? form.data.custom_topic
                                                                : selectedTopic?.name}
                                                        </p>
                                                    </div>
                                                    {selectedExtras.length > 0 && (
                                                        <div>
                                                            <p className="text-mono mb-1 text-[10px] text-white/40 uppercase">
                                                                Extras
                                                            </p>
                                                            <ul className="space-y-1">
                                                                {selectedExtras.map(
                                                                    (extra) => (
                                                                        <li
                                                                            key={
                                                                                extra.slug
                                                                            }
                                                                            className="text-mono flex items-center gap-2 text-xs text-white/80"
                                                                        >
                                                                            <Check
                                                                                size={
                                                                                    10
                                                                                }
                                                                            />{' '}
                                                                            {
                                                                                extra.name
                                                                            }
                                                                        </li>
                                                                    ),
                                                                )}
                                                            </ul>
                                                        </div>
                                                    )}
                                                </div>

                                                <div className="mb-6 border-t border-white/10 py-4">
                                                    <p className="text-mono mb-1 text-xs text-white/50">
                                                        Total Payment
                                                    </p>
                                                    <p className="text-serif text-3xl font-bold text-white">
                                                        {formatRupiah(totalPrice)}
                                                    </p>
                                                </div>

                                                <button
                                                    type="submit"
                                                    disabled={form.processing}
                                                    className={`text-mono w-full rounded-xl bg-white py-4 text-sm font-bold text-indigo-950 shadow-lg shadow-white/10 transition-all hover:bg-white/90 ${form.processing ? 'opacity-50' : ''}`}
                                                >
                                                    {form.processing
                                                        ? 'Processing...'
                                                        : 'Confirm Booking'}
                                                </button>

                                                <button
                                                    onClick={() => setStep(1)}
                                                    className="text-mono mt-3 w-full py-3 text-xs text-white/50 transition-colors hover:text-white"
                                                >
                                                    Edit Selection
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </form>
            </div>
        </>
    );
}
