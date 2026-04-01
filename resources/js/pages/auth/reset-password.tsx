import { Head, useForm } from '@inertiajs/react';
import type { FormEventHandler, SubmitEventHandler } from 'react';
import GlassButton from '@/components/glass-button';
import GlassInput from '@/components/glass-input';
import AuthLayout from '@/layouts/auth-layout';
import password from '@/routes/password';
// import { password } from '@/routes';

export default function ResetPassword({
    token,
    email,
}: {
    token: string;
    email: string;
}) {
    const { data, setData, post, processing, errors, reset } = useForm({
        token: token,
        email: email,
        password: '',
        password_confirmation: '',
    });

    const submit: SubmitEventHandler = (e) => {
        e.preventDefault();
        post(password.store().url, {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <AuthLayout>
            <Head title="Reset Password" />

            <div className="mb-8">
                <h2 className="text-serif text-3xl font-bold text-white">Reset Password</h2>
                <p className="text-mono mt-2 text-sm text-white/50">
                    Enter your new password below.
                </p>
            </div>

            <form onSubmit={submit} className="space-y-4">
                <GlassInput
                    id="email"
                    type="email"
                    label="Email Address"
                    value={data.email}
                    onChange={(e) => setData('email', e.target.value)}
                    error={errors.email}
                    disabled
                />

                <GlassInput
                    id="password"
                    type="password"
                    label="New Password"
                    value={data.password}
                    onChange={(e) => setData('password', e.target.value)}
                    error={errors.password}
                    autoFocus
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

                <GlassButton type="submit" isLoading={processing} className="mt-4">
                    Reset Password
                </GlassButton>
            </form>
        </AuthLayout>
    );
}
