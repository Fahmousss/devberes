import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEventHandler, SubmitEventHandler } from 'react';
import GlassButton from '@/components/glass-button';
import AuthLayout from '@/layouts/auth-layout';
import verification from '@/routes/verification';
import { logout } from '@/routes';

export default function VerifyEmail({ status }: { status?: string }) {
    const { post, processing } = useForm();

    const submit: SubmitEventHandler = (e) => {
        e.preventDefault();
        post(verification.send().url);
    };

    return (
        <AuthLayout>
            <Head title="Email Verification" />

            <div className="mb-4 text-sm text-white/60">
                Thanks for signing up! Before getting started, could you verify your email address by clicking on the link we just emailed to you? If you didn't receive the email, we will gladly send you another.
            </div>

            {status === 'verification-link-sent' && (
                <div className="mb-4 text-sm font-medium text-green-400">
                    A new verification link has been sent to the email address you provided during registration.
                </div>
            )}

            <form onSubmit={submit}>
                <div className="mt-4 flex items-center justify-between">
                    <GlassButton type="submit" isLoading={processing}>
                        Resend Verification Email
                    </GlassButton>
                </div>

                <div className="mt-4 text-center">
                    <Link
                        as="button"
                        method="post"
                        href={logout()}
                        className="text-mono hover:text-white text-xs text-white/40 underline transition-colors"
                    >
                        Log Out
                    </Link>
                </div>
            </form>
        </AuthLayout>
    );
}
