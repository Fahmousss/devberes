import { Head, Link, useForm } from '@inertiajs/react';
import type { SubmitEventHandler } from 'react';
import GlassButton from '@/components/glass-button';
import GlassInput from '@/components/glass-input';
import AuthLayout from '@/layouts/auth-layout';
import { login, register } from '@/routes';
import password from '@/routes/password';

export default function Login() {
    const { data, setData, post, processing, errors, reset } = useForm({
        login: '',
        password: '',
        remember: false,
    });

    const submit: SubmitEventHandler = (e) => {
        e.preventDefault();
        post(login().url, {
            onFinish: () => reset('password'),
        });
    };

    return (
        <AuthLayout>
            <Head title="Log in" />

            <div className="mb-8">
                <h2 className="text-serif text-3xl font-bold text-white">Welcome Back</h2>
                <p className="text-mono mt-2 text-sm text-white/50">
                    Sign in to continue your journey.
                </p>
            </div>

            <form onSubmit={submit} className="space-y-6">
                <GlassInput
                    id="login"
                    type="text"
                    label="Email or Username"
                    value={data.login}
                    onChange={(e) => setData('login', e.target.value)}
                    error={errors.login}
                    autoFocus
                    placeholder="Enter your email or username"
                />

                <GlassInput
                    id="password"
                    type="password"
                    label="Password"
                    value={data.password}
                    onChange={(e) => setData('password', e.target.value)}
                    error={errors.password}
                    placeholder="Enter your password"
                />

                <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input
                            type="checkbox"
                            className="rounded border-white/20 bg-white/5 text-indigo-500 focus:ring-0"
                            checked={data.remember}
                            onChange={(e) => setData('remember', e.target.checked)}
                        />
                        <span className="text-mono text-xs text-white/60">Remember me</span>
                    </label>

                    <Link
                        href={password.request()}
                        className="text-mono text-xs text-white/60 hover:text-white transition-colors"
                    >
                        Forgot password?
                    </Link>
                </div>

                <GlassButton type="submit" isLoading={processing}>
                    Sign In
                </GlassButton>

                <div className="text-center">
                    <p className="text-mono text-xs text-white/40">
                        Don't have an account?{' '}
                        <Link
                            href={register()}
                            className="text-white hover:underline"
                        >
                            Create one
                        </Link>
                    </p>
                </div>
            </form>
        </AuthLayout>
    );
}
