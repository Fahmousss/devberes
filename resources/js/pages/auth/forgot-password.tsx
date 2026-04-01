import { Head, Link, useForm } from '@inertiajs/react';
import type { SubmitEventHandler } from 'react';
import GlassButton from '@/components/glass-button';
import GlassInput from '@/components/glass-input';
import AuthLayout from '@/layouts/auth-layout';
import password from '@/routes/password';
import { login } from '@/routes';
// import { password } from '@/routes';

export default function ForgotPassword({ status }: { status?: string }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit: SubmitEventHandler = (e) => {
        e.preventDefault();
        post(password.email().url);
    };

    return (
        <AuthLayout>
            <Head title="Forgot Password" />

            <div className="mb-4 text-sm text-white/60">
                Forgot your password? No problem. Just let us know your email address and we will email you a password reset link that will allow you to choose a new one.
            </div>

            {status && (
                <div className="mb-4 text-sm font-medium text-green-400">
                    {status}
                </div>
            )}

            <form onSubmit={submit} className="space-y-6">
                <GlassInput
                    id="email"
                    type="email"
                    name="email"
                    label="Email Address"
                    value={data.email}
                    onChange={(e) => setData('email', e.target.value)}
                    error={errors.email}
                    autoFocus
                    placeholder="john@example.com"
                />

                <GlassButton type="submit" isLoading={processing}>
                    Email Password Reset Link
                </GlassButton>

                <div className="mt-4 text-center">
                    <Link
                        href={login()}
                        className="text-mono hover:text-white text-xs text-white/40 underline transition-colors"
                    >
                        Back to Login
                    </Link>
                </div>
            </form>
        </AuthLayout>
    );
}
