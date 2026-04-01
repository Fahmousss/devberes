import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEventHandler } from 'react';
import GlassButton from '@/components/glass-button';
import GlassInput from '@/components/glass-input';
import AuthLayout from '@/layouts/auth-layout';
import { login, register } from '@/routes';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        username: '',
        email: '',
        phone: '',
        password: '',
        password_confirmation: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(register().url, {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <AuthLayout>
            <Head title="Register" />

            <div className="mb-8">
                <h2 className="text-serif text-3xl font-bold text-white">Create Account</h2>
                <p className="text-mono mt-2 text-sm text-white/50">
                    Get started with DevBeres today.
                </p>
            </div>

            <form onSubmit={submit} className="space-y-4">
                <GlassInput
                    id="name"
                    type="text"
                    label="Full Name"
                    value={data.name}
                    onChange={(e) => setData('name', e.target.value)}
                    error={errors.name}
                    autoFocus
                    placeholder="John Doe"
                />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <GlassInput
                        id="username"
                        type="text"
                        label="Username"
                        value={data.username}
                        onChange={(e) => setData('username', e.target.value)}
                        error={errors.username}
                        placeholder="johndoe"
                    />
                    <GlassInput
                        id="phone"
                        type="tel"
                        label="Phone (WhatsApp)"
                        value={data.phone}
                        onChange={(e) => setData('phone', e.target.value)}
                        error={errors.phone}
                        placeholder="+62"
                    />
                </div>

                <GlassInput
                    id="email"
                    type="email"
                    label="Email Address"
                    value={data.email}
                    onChange={(e) => setData('email', e.target.value)}
                    error={errors.email}
                    placeholder="john@example.com"
                />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <GlassInput
                        id="password"
                        type="password"
                        label="Password"
                        value={data.password}
                        onChange={(e) => setData('password', e.target.value)}
                        error={errors.password}
                        placeholder="••••••••"
                    />
                    <GlassInput
                        id="password_confirmation"
                        type="password"
                        label="Confirm Password"
                        value={data.password_confirmation}
                        onChange={(e) => setData('password_confirmation', e.target.value)}
                        error={errors.password_confirmation}
                        placeholder="••••••••"
                    />
                </div>

                <GlassButton type="submit" isLoading={processing} className="mt-4">
                    Create Account
                </GlassButton>

                <div className="text-center">
                    <p className="text-mono text-xs text-white/40">
                        Already have an account?{' '}
                        <Link
                            href={login()}
                            className="text-white hover:underline"
                        >
                            Log in
                        </Link>
                    </p>
                </div>
            </form>
        </AuthLayout>
    );
}
